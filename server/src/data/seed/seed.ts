// Idempotent seed: inserts missing demo users and instruments without wiping existing data.
// Run with: pnpm db:seed
import { envs } from '../../config/envs.ts';
import type { PasswordHasher } from '../../application/ports/password-hasher.port.ts';
import { InstrumentEntity } from '../../domain/instruments/entities/instrument.entity.ts';
import type { Instrument, PrismaClient, User } from '../../generated/prisma/client.ts';
import { BcryptAdapter } from '../../infrastructure/adapters/bcrypt.adapter.ts';
import { PostgresDatabase } from '../postgres/index.ts';
import { instrumentsData, usersData, type SeedInstrument } from './data.ts';
import {
  buildSeedPurchases,
  buildSeedReviews,
  REVIEWER_EMAILS,
  type SeedPurchase,
} from './reviews.data.ts';

const DAY_MS = 24 * 60 * 60 * 1000;

/** Fixed ids make the sample orders idempotent: a second seed finds and keeps them. */
const samplePurchaseId = (index: number) =>
  `00000000-0000-4000-a000-${String(index + 1).padStart(12, '0')}`;

class DatabaseSeeder {
  constructor(
    private readonly prisma: PrismaClient,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  /** Instruments shown in "Escolhas do Johnny": the most expensive of each category. */
  private static pickFeatured(instruments: SeedInstrument[]): Set<string> {
    const mostExpensiveByCategory = new Map<string, SeedInstrument>();

    for (const instrument of instruments) {
      const current = mostExpensiveByCategory.get(instrument.category);
      if (!current || instrument.price > current.price) {
        mostExpensiveByCategory.set(instrument.category, instrument);
      }
    }

    return new Set([...mostExpensiveByCategory.values()].map((instrument) => instrument.name));
  }

  async run() {
    await this.seedUsers();
    await this.seedInstruments();
    const reviewCount = await this.seedReviews();
    console.log(
      `✓ Seed: ${usersData.length} users, ${instrumentsData.length} instruments and ${reviewCount} reviews ensured`,
    );
  }

  private async seedUsers() {
    for (const { profilePic, ...user } of usersData) {
      const passwordHash = await this.passwordHasher.hash(user.password);

      await this.prisma.user.upsert({
        where: { email: user.email },
        create: { ...user, profilePic: profilePic || null, password: passwordHash },
        update: {},
      });
    }
  }

  private async seedInstruments() {
    const featured = DatabaseSeeder.pickFeatured(instrumentsData);

    for (const { image, price, ...instrument } of instrumentsData) {
      const slug = InstrumentEntity.createSlug(instrument.name);
      const isFeatured = featured.has(instrument.name);

      await this.prisma.instrument.upsert({
        where: { slug },
        create: {
          ...instrument,
          slug,
          price: price.toFixed(2),
          isFeatured,
          images: { create: [{ url: image, alt: instrument.name, position: 0 }] },
        },
        update: isFeatured ? { brand: instrument.brand, isFeatured } : { brand: instrument.brand },
      });
    }
  }

  /**
   * Sample reviews, each backed by a delivered order of the reviewer (only buyers may review).
   *
   * @returns How many sample reviews exist.
   */
  private async seedReviews(): Promise<number> {
    const slugs = instrumentsData.map((instrument) => InstrumentEntity.createSlug(instrument.name));
    const instruments = await this.prisma.instrument.findMany({ where: { slug: { in: slugs } } });
    const instrumentBySlug = new Map(
      instruments.map((instrument) => [instrument.slug, instrument]),
    );
    const orderedInstruments = slugs.map((slug) => instrumentBySlug.get(slug));

    const users = await this.prisma.user.findMany({ where: { email: { in: REVIEWER_EMAILS } } });
    const reviewers = REVIEWER_EMAILS.map((email) => users.find((user) => user.email === email));

    const reviews = buildSeedReviews(orderedInstruments.length, reviewers.length);
    const purchases = buildSeedPurchases(reviews);

    for (const [index, purchase] of purchases.entries()) {
      await this.seedPurchase(index, purchase, reviewers, orderedInstruments);
    }

    for (const review of reviews) {
      const reviewer = reviewers[review.reviewerIndex];
      const instrument = orderedInstruments[review.instrumentIndex];
      if (!reviewer || !instrument) continue;

      const createdAt = new Date(Date.now() - review.daysAgo * DAY_MS);
      await this.prisma.review.upsert({
        where: { userId_instrumentId: { userId: reviewer.id, instrumentId: instrument.id } },
        create: {
          userId: reviewer.id,
          instrumentId: instrument.id,
          rating: review.rating,
          comment: review.comment,
          createdAt,
          updatedAt: createdAt,
        },
        update: {},
      });
    }

    await this.refreshRatings(instruments.map((instrument) => instrument.id));
    return reviews.length;
  }

  private async seedPurchase(
    index: number,
    purchase: SeedPurchase,
    reviewers: (User | undefined)[],
    instruments: (Instrument | undefined)[],
  ) {
    const reviewer = reviewers[purchase.reviewerIndex];
    const items = purchase.instrumentIndexes
      .map((instrumentIndex) => instruments[instrumentIndex])
      .filter((instrument) => instrument !== undefined);
    if (!reviewer || !items.length) return;

    const total = items
      .reduce((sum, instrument) => sum + instrument.price.toNumber(), 0)
      .toFixed(2);
    const orderedAt = new Date(Date.now() - purchase.daysAgo * DAY_MS);

    await this.prisma.order.upsert({
      where: { id: samplePurchaseId(index) },
      create: {
        id: samplePurchaseId(index),
        userId: reviewer.id,
        status: 'DELIVERED',
        subtotal: total,
        total,
        recipientName: reviewer.name,
        shippingZipCode: reviewer.zipCode,
        shippingAddress: reviewer.address,
        orderedAt,
        updatedAt: orderedAt,
        items: {
          create: items.map((instrument) => ({
            instrumentId: instrument.id,
            instrumentName: instrument.name,
            unitPrice: instrument.price,
          })),
        },
        payment: {
          create: {
            method: 'CARD',
            status: 'APPROVED',
            amount: total,
            cardLast4: '4242',
            paidAt: orderedAt,
          },
        },
      },
      update: {},
    });
  }

  /** Recalculates the rating kept on each instrument from its reviews. */
  private async refreshRatings(instrumentIds: number[]) {
    const groups = await this.prisma.review.groupBy({
      by: ['instrumentId'],
      where: { instrumentId: { in: instrumentIds } },
      _avg: { rating: true },
      _count: { _all: true },
    });

    for (const group of groups) {
      const average = Math.round((group._avg.rating ?? 0) * 10) / 10;
      await this.prisma.instrument.update({
        where: { id: group.instrumentId },
        data: { ratingAverage: average.toFixed(1), reviewCount: group._count._all },
      });
    }
  }
}

const prisma = PostgresDatabase.createClient(envs.POSTGRES_URL);

try {
  await new DatabaseSeeder(prisma, new BcryptAdapter()).run();
} finally {
  await prisma.$disconnect();
}

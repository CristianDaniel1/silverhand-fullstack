// Idempotent seed: inserts missing demo users and instruments without wiping existing data.
// Run with: pnpm db:seed
import { envs } from '../../config/envs.ts';
import type { PasswordHasher } from '../../application/ports/password-hasher.port.ts';
import { InstrumentEntity } from '../../domain/instruments/entities/instrument.entity.ts';
import type { PrismaClient } from '../../generated/prisma/client.ts';
import { BcryptAdapter } from '../../infrastructure/adapters/bcrypt.adapter.ts';
import { PostgresDatabase } from '../postgres/index.ts';
import { instrumentsData, usersData, type SeedInstrument } from './data.ts';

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

  /** Brand is the word after the instrument type: "Guitarra Fender Stratocaster" → "Fender". */
  private static brandOf(name: string): string {
    return name.split(' ')[1] ?? 'SilverHand';
  }

  async run() {
    await this.seedUsers();
    await this.seedInstruments();
    console.log(
      `✓ Seed: ${usersData.length} users and ${instrumentsData.length} instruments ensured`,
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
          brand: DatabaseSeeder.brandOf(instrument.name),
          price: price.toFixed(2),
          isFeatured,
          images: { create: [{ url: image, alt: instrument.name, position: 0 }] },
        },
        // Existing rows keep their data; only the demo highlights are (re)applied.
        update: isFeatured ? { isFeatured } : {},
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

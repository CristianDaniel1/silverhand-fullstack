import type { OrderStatus } from '@/shared/interfaces/order-status.interface';
import { DEMO_USER_ID, DEMO_USERS } from '../data/demo-users.data';
import seedInstruments from '../data/instruments.seed.json';
import type {
  DemoDb,
  DemoInstrument,
  DemoOrder,
  DemoPaymentMethod,
} from '../interfaces/demo-db.interface';
import type { SeedInstrument } from '../interfaces/seed-instrument.interface';
import { lineTotalOf } from '../utils/mappers.utils';
import { priceOrder } from '../rules/pricing.rules';

/** Bump when the shape of DemoDb changes: old saved demos are replaced by a fresh one. */
export const DEMO_DB_VERSION = 1;

/** First block of each sample order id: it becomes the order number, so each must differ. */
const SAMPLE_ORDER_PREFIXES = ['7f3a91c2', 'b24e0d58', 'e91c4a07', '4c8d2f16', 'a05b7e39'];

const SEED_DATE = Date.parse('2026-01-01T12:00:00.000Z');
const HOUR_MS = 60 * 60 * 1000;

/** Seed order: the first instruments are the newest, as in a freshly seeded API. */
const toInstrument = (seed: SeedInstrument, index: number): DemoInstrument => ({
  id: index + 1,
  slug: seed.slug,
  name: seed.name,
  brand: seed.brand,
  description: null,
  legend: null,
  specs: null,
  price: seed.price,
  stringNum: seed.stringNum,
  stock: seed.stock,
  category: seed.category,
  isFeatured: seed.isFeatured,
  images: [{ id: index + 1, url: seed.image, alt: seed.name }],
  createdAt: new Date(SEED_DATE - index * HOUR_MS).toISOString(),
  archivedAt: null,
});

interface SampleOrder {
  userIndex: number;
  instrumentIndex: number;
  status: OrderStatus;
  method: DemoPaymentMethod;
  daysAgo: number;
}

/** A few orders from the made-up customers, so the admin dashboard has something to show. */
const SAMPLE_ORDERS: SampleOrder[] = [
  { userIndex: 1, instrumentIndex: 2, status: 'DELIVERED', method: 'CARD', daysAgo: 9 },
  { userIndex: 2, instrumentIndex: 4, status: 'PAID', method: 'PIX', daysAgo: 2 },
  { userIndex: 3, instrumentIndex: 1, status: 'PENDING_PAYMENT', method: 'PIX', daysAgo: 1 },
];

const toSampleOrder = (
  sample: SampleOrder,
  index: number,
  instruments: DemoInstrument[],
): DemoOrder | undefined => {
  const user = DEMO_USERS[sample.userIndex];
  const instrument = instruments[sample.instrumentIndex];
  if (!user || !instrument) return undefined;

  const orderedAt = new Date(Date.now() - sample.daysAgo * 24 * HOUR_MS).toISOString();
  const pricing = priceOrder(instrument.price, user.zipCode, sample.method);
  const isPaid = sample.status !== 'PENDING_PAYMENT';
  instrument.stock -= 1;

  return {
    id: `${SAMPLE_ORDER_PREFIXES[index] ?? '00000000'}-0000-4000-9000-00000000000${index + 1}`,
    userId: user.id,
    status: sample.status,
    orderedAt,
    updatedAt: orderedAt,
    ...pricing,
    shipping: { recipientName: user.name, zipCode: user.zipCode, address: user.address },
    payment: {
      method: sample.method,
      status: isPaid ? 'APPROVED' : 'PENDING',
      amount: pricing.total,
      installments: 1,
      pixCode: sample.method === 'PIX' ? 'DEMO-PIX-COPIA-E-COLA' : null,
      cardLast4: sample.method === 'CARD' ? '4242' : null,
      paidAt: isPaid ? orderedAt : null,
    },
    items: [
      {
        id: index + 1,
        instrumentId: instrument.id,
        instrumentName: instrument.name,
        instrumentImage: instrument.images[0]?.url ?? null,
        unitPrice: instrument.price,
        quantity: 1,
        lineTotal: lineTotalOf(instrument.price, 1),
      },
    ],
  };
};

/** The demo as it starts: the seed catalog, the demo account signed in, an empty cart. */
export const createInitialDb = (): DemoDb => {
  const instruments = (seedInstruments as SeedInstrument[]).map(toInstrument);
  const orders = SAMPLE_ORDERS.map((sample, index) =>
    toSampleOrder(sample, index, instruments),
  ).filter((order): order is DemoOrder => Boolean(order));

  return {
    version: DEMO_DB_VERSION,
    sessionUserId: DEMO_USER_ID,
    users: structuredClone(DEMO_USERS),
    instruments,
    carts: [],
    orders,
    lastId: 1000,
  };
};

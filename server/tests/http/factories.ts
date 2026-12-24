import { hash } from 'bcryptjs';
import { InstrumentEntity } from '../../src/domain/instruments/entities/instrument.entity.ts';
import { agent, API, prisma } from './test-app.ts';

let sequence = 0;
const next = () => ++sequence;

export const DEFAULT_PASSWORD = 'senha-forte-123';

/** A valid CPF-shaped number, unique per call. */
const uniqueDigits = (length: number) =>
  String(Date.now() + next())
    .slice(-length)
    .padStart(length, '7');

export const createUser = async (
  overrides: { role?: 'USER_ROLE' | 'ADMIN_ROLE'; zipCode?: string } = {},
) => {
  const id = next();
  return prisma.user.create({
    data: {
      name: `Cliente ${id}`,
      email: `cliente${id}@silverhand.test`,
      cpf: uniqueDigits(11),
      password: await hash(DEFAULT_PASSWORD, 4),
      zipCode: overrides.zipCode ?? '01311000',
      address: 'Av. Paulista, 1000 - São Paulo/SP',
      role: overrides.role ?? 'USER_ROLE',
    },
  });
};

/** A supertest agent with an authenticated session (cookies kept between requests). */
export const signIn = async (overrides: Parameters<typeof createUser>[0] = {}) => {
  const user = await createUser(overrides);
  const session = agent();
  await session
    .post(`${API}/auth/login`)
    .send({ email: user.email, password: DEFAULT_PASSWORD })
    .expect(200);
  return { user, session };
};

export const createInstrument = async (
  overrides: Partial<{
    name: string;
    price: number;
    stock: number;
    category: 'GUITARRA' | 'CONTRABAIXO' | 'VIOLAO';
    brand: string;
    archived: boolean;
  }> = {},
) => {
  const name = overrides.name ?? `Guitarra Teste ${next()}`;
  return prisma.instrument.create({
    data: {
      name,
      slug: InstrumentEntity.createSlug(name),
      brand: overrides.brand ?? 'Fender',
      price: (overrides.price ?? 1000).toFixed(2),
      stringNum: 6,
      stock: overrides.stock ?? 5,
      category: overrides.category ?? 'GUITARRA',
      archivedAt: overrides.archived ? new Date() : null,
      images: {
        create: [
          { url: `https://images.test/${InstrumentEntity.createSlug(name)}.webp`, position: 0 },
        ],
      },
    },
  });
};

/** An order of one unit of the instrument, in the given status (for purchase checks). */
export const createPurchase = async (
  userId: string,
  instrument: Awaited<ReturnType<typeof createInstrument>>,
  status: 'PENDING_PAYMENT' | 'PAID' | 'SHIPPED' | 'DELIVERED' | 'CANCELED' = 'DELIVERED',
) =>
  prisma.order.create({
    data: {
      userId,
      status,
      subtotal: instrument.price,
      total: instrument.price,
      recipientName: 'Cliente',
      shippingZipCode: '01311000',
      shippingAddress: 'Av. Paulista, 1000 - São Paulo/SP',
      items: {
        create: [
          {
            instrumentId: instrument.id,
            instrumentName: instrument.name,
            unitPrice: instrument.price,
          },
        ],
      },
    },
  });

import type { Prisma } from '../../generated/prisma/client.ts';

/** Relations loaded with every instrument. */
export const INSTRUMENT_INCLUDE = {
  images: { orderBy: [{ position: 'asc' }, { id: 'asc' }] },
} satisfies Prisma.InstrumentInclude;

export const CART_INCLUDE = {
  items: { include: { instrument: { include: INSTRUMENT_INCLUDE } }, orderBy: { id: 'asc' } },
} satisfies Prisma.CartInclude;

export const ORDER_INCLUDE = {
  items: { orderBy: { id: 'asc' } },
  payment: true,
} satisfies Prisma.OrderInclude;

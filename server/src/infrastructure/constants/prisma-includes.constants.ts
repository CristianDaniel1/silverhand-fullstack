import type { Prisma } from '../../generated/prisma/client.ts';

/** Relations loaded with every instrument. */
export const INSTRUMENT_INCLUDE = {
  images: { orderBy: [{ position: 'asc' }, { id: 'asc' }] },
} satisfies Prisma.InstrumentInclude;

/** The author's name is the only user data a review shows. */
export const REVIEW_INCLUDE = {
  user: { select: { name: true } },
} satisfies Prisma.ReviewInclude;

/** A review with what its author's list shows of the instrument (name, link and cover). */
export const AUTHORED_REVIEW_INCLUDE = {
  ...REVIEW_INCLUDE,
  instrument: {
    select: {
      id: true,
      slug: true,
      name: true,
      images: { orderBy: [{ position: 'asc' }, { id: 'asc' }], take: 1 },
    },
  },
} satisfies Prisma.ReviewInclude;

export const CART_INCLUDE = {
  items: { include: { instrument: { include: INSTRUMENT_INCLUDE } }, orderBy: { id: 'asc' } },
} satisfies Prisma.CartInclude;

export const ORDER_INCLUDE = {
  items: { orderBy: { id: 'asc' } },
  payment: true,
} satisfies Prisma.OrderInclude;

import type { Prisma } from '../../generated/prisma/client.ts';
import type {
  AUTHORED_REVIEW_INCLUDE,
  CART_INCLUDE,
  INSTRUMENT_INCLUDE,
  ORDER_INCLUDE,
  REVIEW_INCLUDE,
} from '../constants/prisma-includes.constants.ts';

export type InstrumentRow = Prisma.InstrumentGetPayload<{ include: typeof INSTRUMENT_INCLUDE }>;

export type CartRow = Prisma.CartGetPayload<{ include: typeof CART_INCLUDE }>;

export type OrderRow = Prisma.OrderGetPayload<{ include: typeof ORDER_INCLUDE }>;

export type ReviewRow = Prisma.ReviewGetPayload<{ include: typeof REVIEW_INCLUDE }>;

export type AuthoredReviewRow = Prisma.ReviewGetPayload<{
  include: typeof AUTHORED_REVIEW_INCLUDE;
}>;

export type UserRow = Prisma.UserGetPayload<object>;

export type SessionRow = Prisma.SessionGetPayload<object>;

export type PaymentRow = Prisma.PaymentGetPayload<object>;

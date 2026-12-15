import type { Prisma } from '../../generated/prisma/client.ts';
import type {
  CART_INCLUDE,
  INSTRUMENT_INCLUDE,
  ORDER_INCLUDE,
} from '../constants/prisma-includes.constants.ts';

export type InstrumentRow = Prisma.InstrumentGetPayload<{ include: typeof INSTRUMENT_INCLUDE }>;

export type CartRow = Prisma.CartGetPayload<{ include: typeof CART_INCLUDE }>;

export type OrderRow = Prisma.OrderGetPayload<{ include: typeof ORDER_INCLUDE }>;

export type UserRow = Prisma.UserGetPayload<object>;

export type SessionRow = Prisma.SessionGetPayload<object>;

export type PaymentRow = Prisma.PaymentGetPayload<object>;

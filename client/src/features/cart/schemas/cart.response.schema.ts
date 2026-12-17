import * as z from 'zod/mini';
import { InstrumentSchema } from '@/shared/schemas/instrument.response.schema';
import type { Cart, CartItem } from '../interfaces/cart.interface';

export const CartItemSchema: z.ZodMiniType<CartItem> = z.object({
  id: z.number(),
  instrumentId: z.number(),
  quantity: z.number(),
  lineTotal: z.number(),
  instrument: InstrumentSchema,
});

export const CartSchema: z.ZodMiniType<Cart> = z.object({
  id: z.number(),
  items: z.array(CartItemSchema),
  totalItems: z.number(),
  subtotal: z.number(),
});

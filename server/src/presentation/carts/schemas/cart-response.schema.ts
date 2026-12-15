import { z } from 'zod';
import type { CartItemResponseDto } from '../../../application/carts/dtos/cart-item-response.dto.ts';
import type { CartResponseDto } from '../../../application/carts/dtos/cart-response.dto.ts';
import { InstrumentResponseSchema } from '../../instruments/schemas/instrument-response.schema.ts';
import { PriceSchema } from '../../shared/schemas/price.schema.ts';

export const CartItemResponseSchema = z
  .object({
    id: z.number().int(),
    instrumentId: z.number().int(),
    quantity: z.number().int(),
    lineTotal: PriceSchema,
    instrument: InstrumentResponseSchema,
  })
  .meta({ id: 'CartItem' }) satisfies z.ZodType<CartItemResponseDto>;

export const CartResponseSchema = z
  .object({
    id: z.number().int(),
    items: z.array(CartItemResponseSchema),
    totalItems: z.number().int(),
    subtotal: PriceSchema,
  })
  .meta({ id: 'Cart' }) satisfies z.ZodType<CartResponseDto>;

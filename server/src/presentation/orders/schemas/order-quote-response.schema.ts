import { z } from 'zod';
import type { OrderQuoteResponseDto } from '../../../application/orders/dtos/order-quote-response.dto.ts';
import { PriceSchema } from '../../shared/schemas/price.schema.ts';

export const OrderQuoteResponseSchema = z
  .object({
    subtotal: PriceSchema,
    shippingCost: PriceSchema,
    discount: PriceSchema,
    total: PriceSchema,
    maxInstallments: z.number().int(),
  })
  .meta({ id: 'OrderQuote' }) satisfies z.ZodType<OrderQuoteResponseDto>;

import * as z from 'zod/mini';
import { pageSchema } from '@/shared/schemas/page.response.schema';
import type { OrderQuote } from '../interfaces/order-quote.interface';
import type { Order } from '../interfaces/order.interface';

const OrderStatusSchema = z.enum([
  'PENDING_PAYMENT',
  'PAID',
  'SHIPPED',
  'DELIVERED',
  'CANCELED',
  'REFUNDED',
]);

export const OrderSchema: z.ZodMiniType<Order> = z.object({
  id: z.string(),
  userId: z.string(),
  status: OrderStatusSchema,
  nextStatuses: z.array(OrderStatusSchema),
  orderedAt: z.string(),
  updatedAt: z.string(),
  subtotal: z.number(),
  shippingCost: z.number(),
  discount: z.number(),
  total: z.number(),
  shipping: z.object({ recipientName: z.string(), zipCode: z.string(), address: z.string() }),
  payment: z.nullable(
    z.object({
      method: z.enum(['PIX', 'CARD']),
      status: z.enum(['PENDING', 'APPROVED', 'DECLINED', 'REFUNDED', 'CANCELED']),
      amount: z.number(),
      installments: z.number(),
      pixCode: z.nullable(z.string()),
      cardLast4: z.nullable(z.string()),
      paidAt: z.nullable(z.string()),
    }),
  ),
  items: z.array(
    z.object({
      id: z.number(),
      instrumentId: z.number(),
      instrumentName: z.string(),
      instrumentImage: z.nullable(z.string()),
      unitPrice: z.number(),
      quantity: z.number(),
      lineTotal: z.number(),
    }),
  ),
});

export const OrderPageSchema = pageSchema(OrderSchema);

export const OrderQuoteSchema: z.ZodMiniType<OrderQuote> = z.object({
  subtotal: z.number(),
  shippingCost: z.number(),
  discount: z.number(),
  total: z.number(),
  maxInstallments: z.number(),
});

import { z } from 'zod';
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

export const OrderSchema: z.ZodType<Order> = z.object({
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
  payment: z
    .object({
      method: z.enum(['PIX', 'CARD']),
      status: z.enum(['PENDING', 'APPROVED', 'DECLINED', 'REFUNDED', 'CANCELED']),
      amount: z.number(),
      installments: z.number(),
      pixCode: z.string().nullable(),
      cardLast4: z.string().nullable(),
      paidAt: z.string().nullable(),
    })
    .nullable(),
  items: z.array(
    z.object({
      id: z.number(),
      instrumentId: z.number(),
      instrumentName: z.string(),
      instrumentImage: z.string().nullable(),
      unitPrice: z.number(),
      quantity: z.number(),
      lineTotal: z.number(),
    }),
  ),
});

export const OrderPageSchema = pageSchema(OrderSchema);

export const OrderQuoteSchema: z.ZodType<OrderQuote> = z.object({
  subtotal: z.number(),
  shippingCost: z.number(),
  discount: z.number(),
  total: z.number(),
  maxInstallments: z.number(),
});

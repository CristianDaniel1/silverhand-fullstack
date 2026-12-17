import { z } from 'zod';
import type { OrderResponseDto } from '../../../application/orders/dtos/order-response.dto.ts';
import { ORDER_STATUSES } from '../../../domain/orders/constants/order-status.constants.ts';
import {
  PAYMENT_METHODS,
  PAYMENT_STATUSES,
} from '../../../domain/payments/constants/payment.constants.ts';
import { pageResponseSchema } from '../../shared/schemas/page-response.schema.ts';
import { PriceSchema } from '../../shared/schemas/price.schema.ts';

const PaymentResponseSchema = z.object({
  method: z.enum(PAYMENT_METHODS),
  status: z.enum(PAYMENT_STATUSES),
  amount: PriceSchema,
  installments: z.number().int(),
  pixCode: z.string().nullable().meta({ description: 'Pix copia e cola (simulado)' }),
  cardLast4: z.string().nullable(),
  paidAt: z.iso.datetime().nullable(),
});

const OrderItemResponseSchema = z.object({
  id: z.number().int(),
  instrumentId: z.number().int(),
  instrumentName: z.string(),
  instrumentImage: z.string().nullable(),
  unitPrice: PriceSchema,
  quantity: z.number().int(),
  lineTotal: PriceSchema,
});

export const OrderResponseSchema = z
  .object({
    id: z.uuid(),
    userId: z.uuid(),
    status: z.enum(ORDER_STATUSES),
    nextStatuses: z
      .array(z.enum(ORDER_STATUSES))
      .readonly()
      .meta({ description: 'Status para os quais o pedido pode ir em seguida' }),
    orderedAt: z.iso.datetime(),
    updatedAt: z.iso.datetime(),
    subtotal: PriceSchema,
    shippingCost: PriceSchema,
    discount: PriceSchema,
    total: PriceSchema,
    shipping: z.object({ recipientName: z.string(), zipCode: z.string(), address: z.string() }),
    payment: PaymentResponseSchema.nullable(),
    items: z.array(OrderItemResponseSchema),
  })
  .meta({ id: 'Order' }) satisfies z.ZodType<OrderResponseDto>;

export const OrderPageResponseSchema = pageResponseSchema(OrderResponseSchema, 'OrderPage');

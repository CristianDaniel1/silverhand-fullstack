import type { OrderStatus } from '../../../domain/orders/constants/order-status.constants.ts';
import type { PaymentStatus } from '../../../domain/payments/constants/payment.constants.ts';

/** How long an order may await payment before it is canceled and its stock released. */
export const PENDING_ORDER_TTL_MS = 24 * 60 * 60 * 1000;

/** Most orders expired per run; the rest waits for the next one. */
export const EXPIRED_ORDERS_BATCH_SIZE = 100;

/** Payment status that follows an order status change made by an admin or a cancellation. */
export const PAYMENT_STATUS_BY_ORDER_STATUS: Partial<Record<OrderStatus, PaymentStatus>> = {
  PAID: 'APPROVED',
  CANCELED: 'CANCELED',
  REFUNDED: 'REFUNDED',
};

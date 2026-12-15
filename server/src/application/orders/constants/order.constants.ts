import type { OrderStatus } from '../../../domain/orders/constants/order-status.constants.ts';
import type { PaymentStatus } from '../../../domain/payments/constants/payment.constants.ts';

/** Payment status that follows an order status change made by an admin or a cancellation. */
export const PAYMENT_STATUS_BY_ORDER_STATUS: Partial<Record<OrderStatus, PaymentStatus>> = {
  PAID: 'APPROVED',
  CANCELED: 'CANCELED',
  REFUNDED: 'REFUNDED',
};

import type { OrderStatus } from '@/shared/interfaces/order-status.interface';
import type { DemoPaymentStatus } from '../interfaces/demo-db.interface';

/** Life cycle of an order, as the API's ORDER_TRANSITIONS. */
export const ORDER_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  PENDING_PAYMENT: ['PAID', 'CANCELED'],
  PAID: ['SHIPPED', 'REFUNDED'],
  SHIPPED: ['DELIVERED'],
  DELIVERED: [],
  CANCELED: [],
  REFUNDED: [],
};

/** Statuses after which the reserved stock goes back to the shelf. */
export const STOCK_RELEASING_STATUSES: OrderStatus[] = ['CANCELED', 'REFUNDED'];

/** Payment status that follows an order status. */
export const PAYMENT_STATUS_BY_ORDER_STATUS: Partial<Record<OrderStatus, DemoPaymentStatus>> = {
  PAID: 'APPROVED',
  CANCELED: 'CANCELED',
  REFUNDED: 'REFUNDED',
};

/** Statuses whose orders count as revenue. */
export const REVENUE_STATUSES: OrderStatus[] = ['PAID', 'SHIPPED', 'DELIVERED'];

export const canTransition = (from: OrderStatus, to: OrderStatus) =>
  ORDER_TRANSITIONS[from].includes(to);

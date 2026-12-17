import { ORDER_STATUS_LABELS } from '../data/order-status.data';
import type { OrderStatus } from '../interfaces/order.interface';

/** Narrows untrusted text (a URL param, a select value) to an order status. */
export const isOrderStatus = (value: string | null | undefined): value is OrderStatus =>
  Boolean(value && Object.hasOwn(ORDER_STATUS_LABELS, value));

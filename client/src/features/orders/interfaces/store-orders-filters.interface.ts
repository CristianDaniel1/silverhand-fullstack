import type { OrderStatus } from './order.interface';

/** Filters of the admin orders table. */
export interface StoreOrdersFilters {
  status?: OrderStatus;
  page?: number;
  limit?: number;
}

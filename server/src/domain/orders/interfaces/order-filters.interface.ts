import type { Pagination } from '../../shared/interfaces/pagination.interface.ts';
import type { OrderStatus } from '../constants/order-status.constants.ts';

export interface OrderFilters extends Pagination {
  status?: OrderStatus;
  userId?: string;
}

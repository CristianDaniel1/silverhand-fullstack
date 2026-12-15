import type { OrderStatus } from '../../../domain/orders/constants/order-status.constants.ts';

export interface UpdateOrderStatusDto {
  status: OrderStatus;
}

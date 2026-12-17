import type { OrderStatus } from './order.interface';

export interface UpdateOrderStatusParams {
  orderId: string;
  status: OrderStatus;
}

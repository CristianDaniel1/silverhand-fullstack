import type { PaymentUpdate } from '../../payments/interfaces/payment-update.interface.ts';
import type { Page } from '../../shared/interfaces/page.interface.ts';
import type { OrderStatus } from '../constants/order-status.constants.ts';
import type { OrderEntity } from '../entities/order.entity.ts';
import type { NewOrder } from '../interfaces/new-order.interface.ts';
import type { OrderFilters } from '../interfaces/order-filters.interface.ts';

export abstract class OrderRepository {
  abstract create(order: NewOrder): Promise<OrderEntity>;
  abstract findById(id: string): Promise<OrderEntity | null>;
  abstract findMany(filters: OrderFilters): Promise<Page<OrderEntity>>;
  abstract updateStatus(id: string, status: OrderStatus): Promise<OrderEntity>;
  abstract updatePayment(orderId: string, update: PaymentUpdate): Promise<OrderEntity>;
}

import type { OrderEntity } from '../../../domain/entities/order.entity.ts';
import type { OrderRepository } from '../../../domain/repositories/order.repository.ts';

export interface GetOrdersUseCase {
  execute(): Promise<OrderEntity[]>;
}

export class GetOrders implements GetOrdersUseCase {
  constructor(private readonly orderRepository: OrderRepository) {}

  async execute(): Promise<OrderEntity[]> {
    return this.orderRepository.getAll();
  }
}

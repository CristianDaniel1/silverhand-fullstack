import type { OrderEntity } from '../../../domain/entities/order.entity.ts';
import type { OrderRepository } from '../../../domain/repositories/order.repository.ts';

export interface GetOrdersByUserIdUseCase {
  execute(userId: string): Promise<OrderEntity[]>;
}

export class GetOrdersOfUser implements GetOrdersByUserIdUseCase {
  constructor(private readonly orderRepository: OrderRepository) {}

  async execute(userId: string): Promise<OrderEntity[]> {
    return this.orderRepository.getOrdersByUserId(userId);
  }
}

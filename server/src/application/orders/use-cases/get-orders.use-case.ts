import type { OrderEntity } from '../../../domain/orders/entities/order.entity.ts';
import type { OrderRepository } from '../../../domain/orders/repositories/order.repository.ts';
import type { Page } from '../../../domain/shared/interfaces/page.interface.ts';
import type { GetOrdersDto } from '../dtos/get-orders.dto.ts';

export interface GetOrdersUseCase {
  execute(dto: GetOrdersDto): Promise<Page<OrderEntity>>;
}

/** Every order of the store, optionally by status (admin). */
export class GetOrders implements GetOrdersUseCase {
  constructor(private readonly orderRepository: OrderRepository) {}

  execute(dto: GetOrdersDto): Promise<Page<OrderEntity>> {
    return this.orderRepository.findMany(dto);
  }
}

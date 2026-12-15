import type { OrderEntity } from '../../../domain/orders/entities/order.entity.ts';
import type { OrderRepository } from '../../../domain/orders/repositories/order.repository.ts';
import type { Page } from '../../../domain/shared/interfaces/page.interface.ts';
import type { PaginationDto } from '../../shared/dtos/pagination.dto.ts';

export interface GetOrdersOfUserUseCase {
  execute(userId: string, pagination: PaginationDto): Promise<Page<OrderEntity>>;
}

export class GetOrdersOfUser implements GetOrdersOfUserUseCase {
  constructor(private readonly orderRepository: OrderRepository) {}

  execute(userId: string, pagination: PaginationDto): Promise<Page<OrderEntity>> {
    return this.orderRepository.findMany({ ...pagination, userId });
  }
}

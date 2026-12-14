import type { CreateOrderInputDto } from '../../application/orders/dtos/create-order-input.dto.ts';
import type { OrderEntity } from '../entities/order.entity.ts';

export abstract class OrderDatasource {
  abstract create(data: CreateOrderInputDto): Promise<OrderEntity>;
  abstract getOrdersByUserId(userId: string): Promise<OrderEntity[]>;
  abstract getAll(): Promise<OrderEntity[]>;
}

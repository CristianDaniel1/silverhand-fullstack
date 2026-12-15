import type { OrderEntity } from '../../../domain/orders/entities/order.entity.ts';
import type { OrderRepository } from '../../../domain/orders/repositories/order.repository.ts';
import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { UserEntity } from '../../../domain/users/entities/user.entity.ts';

export interface GetOrderUseCase {
  execute(actor: UserEntity, orderId: string): Promise<OrderEntity>;
}

export class GetOrder implements GetOrderUseCase {
  constructor(private readonly orderRepository: OrderRepository) {}

  async execute(actor: UserEntity, orderId: string): Promise<OrderEntity> {
    const order = await this.orderRepository.findById(orderId);
    if (!order) throw CustomError.notFound('ORDER_NOT_FOUND', 'Pedido não encontrado');
    order.assertAccessibleBy(actor);

    return order;
  }
}

import type { OrderEntity } from '../../../domain/orders/entities/order.entity.ts';
import type { OrderRepository } from '../../../domain/orders/repositories/order.repository.ts';
import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { UserEntity } from '../../../domain/users/entities/user.entity.ts';
import type { OrderStatusService } from '../services/order-status.service.ts';

export interface CancelOrderUseCase {
  execute(actor: UserEntity, orderId: string): Promise<OrderEntity>;
}

/** Cancels an order awaiting payment and puts its items back in stock. */
export class CancelOrder implements CancelOrderUseCase {
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly statusService: OrderStatusService,
  ) {}

  async execute(actor: UserEntity, orderId: string): Promise<OrderEntity> {
    const order = await this.orderRepository.findById(orderId);
    if (!order) throw CustomError.notFound('ORDER_NOT_FOUND', 'Pedido não encontrado');
    order.assertAccessibleBy(actor);

    return this.statusService.changeStatus(order.id, 'CANCELED');
  }
}

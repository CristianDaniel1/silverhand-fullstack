import type { OrderEntity } from '../../../domain/orders/entities/order.entity.ts';
import type { OrderRepository } from '../../../domain/orders/repositories/order.repository.ts';
import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { UpdateOrderStatusDto } from '../dtos/update-order-status.dto.ts';
import type { OrderStatusService } from '../services/order-status.service.ts';

export interface UpdateOrderStatusUseCase {
  execute(orderId: string, dto: UpdateOrderStatusDto): Promise<OrderEntity>;
}

/** Admin transition along the life cycle (ship, deliver, refund, cancel). */
export class UpdateOrderStatus implements UpdateOrderStatusUseCase {
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly statusService: OrderStatusService,
  ) {}

  async execute(orderId: string, { status }: UpdateOrderStatusDto): Promise<OrderEntity> {
    const order = await this.orderRepository.findById(orderId);
    if (!order) throw CustomError.notFound('ORDER_NOT_FOUND', 'Pedido não encontrado');

    return this.statusService.changeStatus(order, status);
  }
}

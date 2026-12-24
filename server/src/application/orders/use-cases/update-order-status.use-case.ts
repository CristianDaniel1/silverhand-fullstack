import type { OrderEntity } from '../../../domain/orders/entities/order.entity.ts';
import type { UpdateOrderStatusDto } from '../dtos/update-order-status.dto.ts';
import type { OrderStatusService } from '../services/order-status.service.ts';

export interface UpdateOrderStatusUseCase {
  execute(orderId: string, dto: UpdateOrderStatusDto): Promise<OrderEntity>;
}

/** Admin transition along the life cycle (ship, deliver, refund, cancel). */
export class UpdateOrderStatus implements UpdateOrderStatusUseCase {
  constructor(private readonly statusService: OrderStatusService) {}

  execute(orderId: string, { status }: UpdateOrderStatusDto): Promise<OrderEntity> {
    return this.statusService.changeStatus(orderId, status);
  }
}

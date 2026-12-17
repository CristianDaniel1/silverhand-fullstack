import type { OrderStatus } from '../../../domain/orders/constants/order-status.constants.ts';
import type { OrderEntity } from '../../../domain/orders/entities/order.entity.ts';
import type { ShippingDetails } from '../../../domain/orders/interfaces/shipping-details.interface.ts';
import { OrderItemResponseDto } from './order-item-response.dto.ts';
import { PaymentResponseDto } from './payment-response.dto.ts';

export class OrderResponseDto {
  private constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly status: OrderStatus,
    /** Statuses the order can move to next (empty when final). */
    public readonly nextStatuses: readonly OrderStatus[],
    public readonly orderedAt: string,
    public readonly updatedAt: string,
    public readonly subtotal: number,
    public readonly shippingCost: number,
    public readonly discount: number,
    public readonly total: number,
    public readonly shipping: ShippingDetails,
    public readonly payment: PaymentResponseDto | null,
    public readonly items: OrderItemResponseDto[],
  ) {}

  static fromEntity(order: OrderEntity): OrderResponseDto {
    const payment = order.payment ? PaymentResponseDto.fromEntity(order.payment) : null;

    return new OrderResponseDto(
      order.id,
      order.userId,
      order.status,
      order.nextStatuses,
      order.orderedAt.toISOString(),
      order.updatedAt.toISOString(),
      order.subtotal.toDecimal(),
      order.shippingCost.toDecimal(),
      order.discount.toDecimal(),
      order.total.toDecimal(),
      order.shipping,
      payment,
      order.items.map((orderItem) => OrderItemResponseDto.fromEntity(orderItem)),
    );
  }
}

import type { OrderItemEntity } from '../../../domain/orders/entities/order-item.entity.ts';

export class OrderItemResponseDto {
  private constructor(
    public readonly id: number,
    public readonly instrumentId: number,
    public readonly instrumentName: string,
    public readonly instrumentImage: string | null,
    public readonly unitPrice: number,
    public readonly quantity: number,
    public readonly lineTotal: number,
  ) {}

  static fromEntity(orderItem: OrderItemEntity): OrderItemResponseDto {
    return new OrderItemResponseDto(
      orderItem.id,
      orderItem.instrumentId,
      orderItem.instrumentName,
      orderItem.instrumentImage,
      orderItem.unitPrice.toDecimal(),
      orderItem.quantity,
      orderItem.total.toDecimal(),
    );
  }
}

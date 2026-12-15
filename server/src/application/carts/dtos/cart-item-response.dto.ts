import type { CartItemEntity } from '../../../domain/carts/entities/cart-item.entity.ts';
import { InstrumentResponseDto } from '../../instruments/dtos/instrument-response.dto.ts';

export class CartItemResponseDto {
  private constructor(
    public readonly id: number,
    public readonly instrumentId: number,
    public readonly quantity: number,
    /** Unit price times quantity, in reais. */
    public readonly lineTotal: number,
    public readonly instrument: InstrumentResponseDto,
  ) {}

  static fromEntity(cartItem: CartItemEntity): CartItemResponseDto {
    return new CartItemResponseDto(
      cartItem.id ?? 0,
      cartItem.instrument.id,
      cartItem.quantity,
      cartItem.total.toDecimal(),
      InstrumentResponseDto.fromEntity(cartItem.instrument),
    );
  }
}

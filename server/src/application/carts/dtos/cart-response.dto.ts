import type { CartEntity } from '../../../domain/carts/entities/cart.entity.ts';
import { CartItemResponseDto } from './cart-item-response.dto.ts';

export class CartResponseDto {
  private constructor(
    public readonly id: number,
    public readonly items: CartItemResponseDto[],
    public readonly totalItems: number,
    /** Sum of the items, in reais. */
    public readonly subtotal: number,
  ) {}

  static fromEntity(cart: CartEntity): CartResponseDto {
    return new CartResponseDto(
      cart.id,
      cart.items.map((cartItem) => CartItemResponseDto.fromEntity(cartItem)),
      cart.totalItems,
      cart.subtotal.toDecimal(),
    );
  }
}

import type { CreateCartItemDto } from '../../application/carts/dtos/create-cart-item.dto.ts';
import type { UpdateCartItemDto } from '../../application/carts/dtos/update-cart-item.dtos.ts';
import type { CartItemEntity } from '../entities/cart-item.entity.ts';

export abstract class CartItemDatasource {
  abstract create(createCartItemDto: CreateCartItemDto, cartId: number): Promise<CartItemEntity>;
  abstract findByCartIdAndInstrumentId(
    cartId: number,
    instrumentId: number,
  ): Promise<CartItemEntity | null>;
  abstract findById(id: number): Promise<CartItemEntity>;
  abstract updateById(updateCartItemDto: UpdateCartItemDto): Promise<CartItemEntity>;
  abstract deleteById(id: number): Promise<CartItemEntity>;
}

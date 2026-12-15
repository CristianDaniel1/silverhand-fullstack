import { CartItemEntity } from '../../domain/carts/entities/cart-item.entity.ts';
import { CartEntity } from '../../domain/carts/entities/cart.entity.ts';
import type { CartRow } from '../interfaces/prisma-rows.interface.ts';
import { InstrumentMapper } from './instrument.mapper.ts';

export class CartMapper {
  static toEntity(row: CartRow): CartEntity {
    const cartItems = row.items.map(
      (cartItem) =>
        new CartItemEntity(
          InstrumentMapper.toEntity(cartItem.instrument),
          cartItem.quantity,
          cartItem.id,
        ),
    );

    return new CartEntity(row.id, row.userId, cartItems);
  }
}

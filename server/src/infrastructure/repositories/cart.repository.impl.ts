import type { CartItemEntity } from '../../domain/carts/entities/cart-item.entity.ts';
import type { CartEntity } from '../../domain/carts/entities/cart.entity.ts';
import type { CartRepository } from '../../domain/carts/repositories/cart.repository.ts';
import type { PrismaDb } from '../../data/postgres/index.ts';
import { CART_INCLUDE } from '../constants/prisma-includes.constants.ts';
import { CartMapper } from '../mappers/cart.mapper.ts';

export class CartRepositoryImpl implements CartRepository {
  constructor(private readonly db: PrismaDb) {}

  async getOrCreate(userId: string): Promise<CartEntity> {
    const row = await this.db.cart.upsert({
      where: { userId },
      create: { userId },
      update: {},
      include: CART_INCLUDE,
    });
    return CartMapper.toEntity(row);
  }

  async findByUserId(userId: string): Promise<CartEntity | null> {
    const row = await this.db.cart.findUnique({ where: { userId }, include: CART_INCLUDE });
    return row && CartMapper.toEntity(row);
  }

  async saveItem(cartId: number, cartItem: CartItemEntity): Promise<CartItemEntity> {
    const instrumentId = cartItem.instrument.id;
    const row = await this.db.cartItem.upsert({
      where: { cartId_instrumentId: { cartId, instrumentId } },
      create: { cartId, instrumentId, quantity: cartItem.quantity },
      update: { quantity: cartItem.quantity },
    });
    return cartItem.withId(row.id);
  }

  async deleteItem(itemId: number): Promise<void> {
    await this.db.cartItem.delete({ where: { id: itemId } });
  }

  async clear(cartId: number): Promise<void> {
    await this.db.cartItem.deleteMany({ where: { cartId } });
  }
}

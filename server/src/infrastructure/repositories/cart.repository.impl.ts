import type { CartItemEntity } from '../../domain/carts/entities/cart-item.entity.ts';
import type { CartEntity } from '../../domain/carts/entities/cart.entity.ts';
import type { CartRepository } from '../../domain/carts/repositories/cart.repository.ts';
import type { PrismaDb } from '../../data/postgres/index.ts';
import { CART_INCLUDE } from '../constants/prisma-includes.constants.ts';
import { CartMapper } from '../mappers/cart.mapper.ts';

export class CartRepositoryImpl implements CartRepository {
  constructor(private readonly db: PrismaDb) {}

  async getOrCreate(userId: string): Promise<CartEntity> {
    const cart = await this.findByUserId(userId);
    if (cart) return cart;

    await this.createIfMissing(userId);
    const row = await this.db.cart.findUniqueOrThrow({ where: { userId }, include: CART_INCLUDE });
    return CartMapper.toEntity(row);
  }

  async getOrCreateForUpdate(userId: string): Promise<CartEntity> {
    await this.createIfMissing(userId);
    await this.db.$queryRaw`SELECT id FROM carts WHERE user_id = ${userId}::uuid FOR UPDATE`;
    return this.getOrCreate(userId);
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

  /** Concurrent first accesses may both try to create the cart; the second one is a no-op. */
  private async createIfMissing(userId: string): Promise<void> {
    await this.db.cart.createMany({ data: { userId }, skipDuplicates: true });
  }
}

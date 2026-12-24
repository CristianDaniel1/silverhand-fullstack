import type { CartItemEntity } from '../entities/cart-item.entity.ts';
import type { CartEntity } from '../entities/cart.entity.ts';

export abstract class CartRepository {
  /** Loads the user's cart with its instruments, creating an empty one when it does not exist. */
  abstract getOrCreate(userId: string): Promise<CartEntity>;
  /** Like getOrCreate, but locks the cart until the transaction ends. Only for units of work. */
  abstract getOrCreateForUpdate(userId: string): Promise<CartEntity>;
  abstract findByUserId(userId: string): Promise<CartEntity | null>;
  /** Inserts or updates an item and returns it with its id. */
  abstract saveItem(cartId: number, cartItem: CartItemEntity): Promise<CartItemEntity>;
  abstract deleteItem(itemId: number): Promise<void>;
  abstract clear(cartId: number): Promise<void>;
}

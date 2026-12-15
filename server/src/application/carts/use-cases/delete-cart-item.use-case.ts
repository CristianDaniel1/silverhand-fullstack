import type { CartRepository } from '../../../domain/carts/repositories/cart.repository.ts';

export interface DeleteCartItemUseCase {
  execute(userId: string, itemId: number): Promise<void>;
}

/** Removes an item of the user's own cart (items of other carts are not found). */
export class DeleteCartItem implements DeleteCartItemUseCase {
  constructor(private readonly cartRepository: CartRepository) {}

  async execute(userId: string, itemId: number): Promise<void> {
    const cart = await this.cartRepository.getOrCreate(userId);
    const cartItem = cart.remove(itemId);
    if (cartItem.id) await this.cartRepository.deleteItem(cartItem.id);
  }
}

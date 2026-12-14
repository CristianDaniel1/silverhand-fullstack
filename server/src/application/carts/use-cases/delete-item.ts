import type { CartItemEntity } from '../../../domain/entities/cart-item.entity';
import type { CartItemRepository } from '../../../domain/repositories/cart-item.repository';
import type { CartRepository } from '../../../domain/repositories/cart.repository';
import { findOwnedCartItem } from './find-owned-cart-item';

export interface DeleteCartItemUseCase {
  execute(id: number, userId: string): Promise<CartItemEntity>;
}

export class DeleteCartItem implements DeleteCartItemUseCase {
  constructor(
    private readonly cartItemRepository: CartItemRepository,
    private readonly cartRepository: CartRepository,
  ) {}

  async execute(id: number, userId: string): Promise<CartItemEntity> {
    await findOwnedCartItem({
      itemId: id,
      userId,
      cartRepository: this.cartRepository,
      cartItemRepository: this.cartItemRepository,
    });

    return this.cartItemRepository.deleteById(id);
  }
}

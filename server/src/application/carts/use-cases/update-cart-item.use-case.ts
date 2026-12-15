import type { CartItemEntity } from '../../../domain/carts/entities/cart-item.entity.ts';
import type { CartRepository } from '../../../domain/carts/repositories/cart.repository.ts';
import type { UpdateCartItemDto } from '../dtos/update-cart-item.dto.ts';

export interface UpdateCartItemUseCase {
  execute(userId: string, itemId: number, dto: UpdateCartItemDto): Promise<CartItemEntity>;
}

/** Sets the quantity of an item of the user's own cart. */
export class UpdateCartItem implements UpdateCartItemUseCase {
  constructor(private readonly cartRepository: CartRepository) {}

  async execute(
    userId: string,
    itemId: number,
    { quantity }: UpdateCartItemDto,
  ): Promise<CartItemEntity> {
    const cart = await this.cartRepository.getOrCreate(userId);
    const cartItem = cart.changeQuantity(itemId, quantity);
    return this.cartRepository.saveItem(cart.id, cartItem);
  }
}

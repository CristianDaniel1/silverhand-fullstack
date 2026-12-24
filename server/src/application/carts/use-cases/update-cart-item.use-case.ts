import type { CartItemEntity } from '../../../domain/carts/entities/cart-item.entity.ts';
import type { UnitOfWork } from '../../ports/unit-of-work.port.ts';
import type { UpdateCartItemDto } from '../dtos/update-cart-item.dto.ts';

export interface UpdateCartItemUseCase {
  execute(userId: string, itemId: number, dto: UpdateCartItemDto): Promise<CartItemEntity>;
}

/** Sets the quantity of an item of the user's own cart. */
export class UpdateCartItem implements UpdateCartItemUseCase {
  constructor(private readonly unitOfWork: UnitOfWork) {}

  execute(
    userId: string,
    itemId: number,
    { quantity }: UpdateCartItemDto,
  ): Promise<CartItemEntity> {
    return this.unitOfWork.run(async ({ cartRepository }) => {
      const cart = await cartRepository.getOrCreateForUpdate(userId);
      const cartItem = cart.changeQuantity(itemId, quantity);
      return cartRepository.saveItem(cart.id, cartItem);
    });
  }
}

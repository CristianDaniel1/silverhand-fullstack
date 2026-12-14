import type { CartItemEntity } from '../../../domain/entities/cart-item.entity';
import type { CartItemRepository } from '../../../domain/repositories/cart-item.repository';
import type { CartRepository } from '../../../domain/repositories/cart.repository';
import type { UpdateCartItemDto } from '../dtos/update-cart-item.dtos';
import { findOwnedCartItem } from './find-owned-cart-item';

export interface UpdateCartItemUseCase {
  execute(dto: UpdateCartItemDto, userId: string): Promise<CartItemEntity>;
}

export class UpdateCartItem implements UpdateCartItemUseCase {
  constructor(
    private readonly cartItemRepository: CartItemRepository,
    private readonly cartRepository: CartRepository,
  ) {}

  async execute(dto: UpdateCartItemDto, userId: string): Promise<CartItemEntity> {
    const existingItem = await findOwnedCartItem({
      itemId: dto.id,
      userId,
      cartRepository: this.cartRepository,
      cartItemRepository: this.cartItemRepository,
    });

    const { quantity: quantityDto } = dto;

    if (quantityDto && quantityDto < 0 && existingItem.quantity - 1 < 1) {
      const deletedItem = await this.cartItemRepository.deleteById(existingItem.id);

      const updateDeleted = deletedItem;
      updateDeleted.quantity = updateDeleted.quantity - 1;
      return updateDeleted;
    } else
      return this.cartItemRepository.updateById({
        id: existingItem.id,
        quantity: existingItem.quantity + (dto.quantity || 1),
      });
  }
}

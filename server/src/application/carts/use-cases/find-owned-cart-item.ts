import type { CartItemEntity } from '../../../domain/entities/cart-item.entity.ts';
import type { CartItemRepository } from '../../../domain/repositories/cart-item.repository.ts';
import type { CartRepository } from '../../../domain/repositories/cart.repository.ts';
import { CustomError } from '../../../shared/errors/custom.error.ts';

interface FindOwnedCartItemParams {
  itemId: number;
  userId: string;
  cartRepository: CartRepository;
  cartItemRepository: CartItemRepository;
}

/**
 * Loads a cart item only if it belongs to the user's cart.
 *
 * Items of other users are reported as not found, so their existence is not revealed.
 *
 * @returns The cart item owned by the user.
 */
export const findOwnedCartItem = async ({
  itemId,
  userId,
  cartRepository,
  cartItemRepository,
}: FindOwnedCartItemParams): Promise<CartItemEntity> => {
  const cart = await cartRepository.findByUserId(userId);
  const item = await cartItemRepository.findById(itemId);

  if (!cart || !item || item.cartId !== cart.id) throw CustomError.notFound('Item não encontrado');

  return item;
};

import type { CartEntity } from '../../../domain/carts/entities/cart.entity.ts';
import type { CartRepository } from '../../../domain/carts/repositories/cart.repository.ts';

export interface GetCartUseCase {
  execute(userId: string): Promise<CartEntity>;
}

/** The user's cart; an empty one is created on first access. */
export class GetCart implements GetCartUseCase {
  constructor(private readonly cartRepository: CartRepository) {}

  execute(userId: string): Promise<CartEntity> {
    return this.cartRepository.getOrCreate(userId);
  }
}

import type { CartRepository } from '../../../domain/carts/repositories/cart.repository.ts';

export interface ClearCartUseCase {
  execute(userId: string): Promise<void>;
}

export class ClearCart implements ClearCartUseCase {
  constructor(private readonly cartRepository: CartRepository) {}

  async execute(userId: string): Promise<void> {
    const cart = await this.cartRepository.findByUserId(userId);
    if (cart) await this.cartRepository.clear(cart.id);
  }
}

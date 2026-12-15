import type { CartItemEntity } from '../../../domain/carts/entities/cart-item.entity.ts';
import type { CartRepository } from '../../../domain/carts/repositories/cart.repository.ts';
import type { InstrumentRepository } from '../../../domain/instruments/repositories/instrument.repository.ts';
import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { AddToCartDto } from '../dtos/add-to-cart.dto.ts';

export interface AddToCartUseCase {
  execute(userId: string, dto: AddToCartDto): Promise<CartItemEntity>;
}

/** Adds an instrument, summing with the quantity already in the cart. */
export class AddToCart implements AddToCartUseCase {
  constructor(
    private readonly cartRepository: CartRepository,
    private readonly instrumentRepository: InstrumentRepository,
  ) {}

  async execute(userId: string, { instrumentId, quantity }: AddToCartDto): Promise<CartItemEntity> {
    const instrument = await this.instrumentRepository.findById(instrumentId);
    if (!instrument) {
      throw CustomError.notFound('INSTRUMENT_NOT_FOUND', 'Instrumento não encontrado');
    }

    const cart = await this.cartRepository.getOrCreate(userId);
    const cartItem = cart.add(instrument, quantity);
    return this.cartRepository.saveItem(cart.id, cartItem);
  }
}

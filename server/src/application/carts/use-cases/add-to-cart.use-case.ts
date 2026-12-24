import type { CartItemEntity } from '../../../domain/carts/entities/cart-item.entity.ts';
import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { UnitOfWork } from '../../ports/unit-of-work.port.ts';
import type { AddToCartDto } from '../dtos/add-to-cart.dto.ts';

export interface AddToCartUseCase {
  execute(userId: string, dto: AddToCartDto): Promise<CartItemEntity>;
}

/** Adds an instrument, summing with the quantity already in the cart. */
export class AddToCart implements AddToCartUseCase {
  constructor(private readonly unitOfWork: UnitOfWork) {}

  execute(userId: string, { instrumentId, quantity }: AddToCartDto): Promise<CartItemEntity> {
    return this.unitOfWork.run(async ({ cartRepository, instrumentRepository }) => {
      const instrument = await instrumentRepository.findById(instrumentId);
      if (!instrument) {
        throw CustomError.notFound('INSTRUMENT_NOT_FOUND', 'Instrumento não encontrado');
      }

      const cart = await cartRepository.getOrCreateForUpdate(userId);
      const cartItem = cart.add(instrument, quantity);
      return cartRepository.saveItem(cart.id, cartItem);
    });
  }
}

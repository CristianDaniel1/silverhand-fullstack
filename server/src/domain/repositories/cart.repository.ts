import type { CreateCartDto } from '../../application/carts/dtos/create-cart.dto.ts';
import type { CartEntity } from '../entities/cart.entity.ts';

export abstract class CartRepository {
  abstract create(createCartDto: CreateCartDto): Promise<CartEntity>;
  abstract getCartItems(userId: string): Promise<CartEntity>;
  abstract findByUserId(userId: string): Promise<CartEntity | null>;
  abstract deleteByUserId(userId: string, cartId: number): Promise<CartEntity>;
}

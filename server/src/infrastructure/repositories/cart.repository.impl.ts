import type { CreateCartDto } from '../../application/carts/dtos/create-cart.dto.ts';
import type { CartDatasource } from '../../domain/datasources/cart.datasource.ts';
import type { CartEntity } from '../../domain/entities/cart.entity.ts';
import type { CartRepository } from '../../domain/repositories/cart.repository.ts';

export class CartRepositoryImpl implements CartRepository {
  constructor(private readonly datasource: CartDatasource) {}
  getCartItems(userId: string): Promise<CartEntity> {
    return this.datasource.getCartItems(userId);
  }
  create(createCartDto: CreateCartDto): Promise<CartEntity> {
    return this.datasource.create(createCartDto);
  }
  findByUserId(userId: string): Promise<CartEntity | null> {
    return this.datasource.findByUserId(userId);
  }
  deleteByUserId(userId: string, cartId: number): Promise<CartEntity> {
    return this.datasource.deleteByUserId(userId, cartId);
  }
}

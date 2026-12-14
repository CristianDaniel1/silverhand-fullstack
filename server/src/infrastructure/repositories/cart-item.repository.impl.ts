import type { CreateCartItemDto } from '../../application/carts/dtos/create-cart-item.dto.ts';
import type { UpdateCartItemDto } from '../../application/carts/dtos/update-cart-item.dtos.ts';
import type { CartItemDatasource } from '../../domain/datasources/cart-item.datasource.ts';
import type { CartItemEntity } from '../../domain/entities/cart-item.entity.ts';
import type { CartItemRepository } from '../../domain/repositories/cart-item.repository.ts';

export class CartItemRepositoryImpl implements CartItemRepository {
  constructor(private readonly datasource: CartItemDatasource) {}
  findById(id: number): Promise<CartItemEntity> {
    return this.datasource.findById(id);
  }
  findByCartIdAndInstrumentId(
    cartId: number,
    instrumentId: number,
  ): Promise<CartItemEntity | null> {
    return this.datasource.findByCartIdAndInstrumentId(cartId, instrumentId);
  }
  create(createCartItemDto: CreateCartItemDto, cartId: number): Promise<CartItemEntity> {
    return this.datasource.create(createCartItemDto, cartId);
  }
  updateById(updateCartItemDto: UpdateCartItemDto): Promise<CartItemEntity> {
    return this.datasource.updateById(updateCartItemDto);
  }
  deleteById(id: number): Promise<CartItemEntity> {
    return this.datasource.deleteById(id);
  }
}

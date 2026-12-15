import type {
  AddToCartUseCase,
  ClearCartUseCase,
  DeleteCartItemUseCase,
  GetCartUseCase,
  UpdateCartItemUseCase,
} from '../../../application/carts/use-cases/index.ts';

export interface CartUseCases {
  getCart: GetCartUseCase;
  addToCart: AddToCartUseCase;
  updateCartItem: UpdateCartItemUseCase;
  deleteCartItem: DeleteCartItemUseCase;
  clearCart: ClearCartUseCase;
}

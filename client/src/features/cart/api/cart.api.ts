import { http } from '@/shared/lib/http';
import type { Cart, CartItem } from '../interfaces/cart.interface';
import type { UpdateCartItemParams } from '../interfaces/update-cart-item-params.interface';

export const fetchCart = async (): Promise<Cart> => {
  const response = await http.get<Cart>('cart');
  return response.data;
};

export const addToCart = async (instrumentId: number): Promise<CartItem> => {
  const response = await http.post<CartItem>('cart/items', { instrumentId });
  return response.data;
};

export const updateCartItem = async ({ id, quantity }: UpdateCartItemParams): Promise<CartItem> => {
  const response = await http.patch<CartItem>(`cart/items/${id}`, { quantity });
  return response.data;
};

export const deleteCartItem = async (id: number): Promise<void> => {
  await http.delete(`cart/items/${id}`);
};

export const clearCart = async (): Promise<void> => {
  await http.delete('cart');
};

import { http } from '@/shared/lib/http';
import { parseResponse } from '@/shared/lib/parse-response';
import type { AddToCartParams } from '../interfaces/add-to-cart-params.interface';
import type { Cart, CartItem } from '../interfaces/cart.interface';
import type { UpdateCartItemParams } from '../interfaces/update-cart-item-params.interface';
import { CartItemSchema, CartSchema } from '../schemas/cart.response.schema';

export const fetchCart = async (): Promise<Cart> => {
  const response = await http.get<unknown>('cart');
  return parseResponse(CartSchema, response.data);
};

/** Adds units of an instrument; the API merges them with the line already in the cart. */
export const addToCart = async (params: AddToCartParams): Promise<CartItem> => {
  const response = await http.post<unknown>('cart/items', params);
  return parseResponse(CartItemSchema, response.data);
};

export const updateCartItem = async ({ id, quantity }: UpdateCartItemParams): Promise<CartItem> => {
  const response = await http.patch<unknown>(`cart/items/${id}`, { quantity });
  return parseResponse(CartItemSchema, response.data);
};

export const deleteCartItem = async (id: number): Promise<void> => {
  await http.delete(`cart/items/${id}`);
};

export const clearCart = async (): Promise<void> => {
  await http.delete('cart');
};

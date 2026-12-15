import type { Cart, CartItem } from '../interfaces/cart.interface';

/**
 * Cart with an item added or updated, so the UI reflects a change before the next refetch.
 *
 * @param cart - Cached cart (undefined when not loaded yet).
 * @param changedItem - Item returned by the API after the change.
 */
export const upsertCartItem = (cart: Cart | undefined, changedItem: CartItem): Cart | undefined => {
  if (!cart) return cart;

  const hasItem = cart.items.some((cartItem) => cartItem.id === changedItem.id);
  const items = hasItem
    ? cart.items.map((cartItem) => (cartItem.id === changedItem.id ? changedItem : cartItem))
    : [...cart.items, changedItem];

  return {
    ...cart,
    items,
    totalItems: items.reduce((total, cartItem) => total + cartItem.quantity, 0),
    subtotal: items.reduce((total, cartItem) => total + cartItem.lineTotal, 0),
  };
};

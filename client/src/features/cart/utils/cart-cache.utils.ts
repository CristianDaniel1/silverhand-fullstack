import type { Cart, CartItem } from '../interfaces/cart.interface';

/** Cart with its items replaced and the totals recomputed. */
const withItems = (cart: Cart, items: CartItem[]): Cart => ({
  ...cart,
  items,
  totalItems: items.reduce((total, cartItem) => total + cartItem.quantity, 0),
  subtotal: items.reduce((total, cartItem) => total + cartItem.lineTotal, 0),
});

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

  return withItems(cart, items);
};

/** Cart with a new quantity for one item, priced locally until the API answers. */
export const setCartItemQuantity = (
  cart: Cart | undefined,
  itemId: number,
  quantity: number,
): Cart | undefined => {
  if (!cart) return cart;

  const items = cart.items.map((cartItem) =>
    cartItem.id === itemId
      ? { ...cartItem, quantity, lineTotal: cartItem.instrument.price * quantity }
      : cartItem,
  );
  return withItems(cart, items);
};

/** Cart without one item. */
export const removeCartItem = (cart: Cart | undefined, itemId: number): Cart | undefined =>
  cart &&
  withItems(
    cart,
    cart.items.filter((cartItem) => cartItem.id !== itemId),
  );

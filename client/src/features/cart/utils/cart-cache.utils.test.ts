import { describe, expect, test } from 'vitest';
import { buildInstrument } from '@/shared/testing/fixtures';
import type { Cart, CartItem } from '../interfaces/cart.interface';
import { removeCartItem, setCartItemQuantity, upsertCartItem } from './cart-cache.utils';

const buildCartItem = (overrides: Partial<CartItem> = {}): CartItem => ({
  id: 1,
  instrumentId: 7,
  quantity: 1,
  lineTotal: 100,
  instrument: buildInstrument({ price: 100 }),
  ...overrides,
});

const cart: Cart = { id: 1, items: [buildCartItem()], totalItems: 1, subtotal: 100 };

describe('cart cache utils', () => {
  test('replaces a changed item and recomputes the totals', () => {
    const updatedCart = upsertCartItem(cart, buildCartItem({ quantity: 3, lineTotal: 300 }));

    expect(updatedCart?.items).toHaveLength(1);
    expect(updatedCart).toMatchObject({ totalItems: 3, subtotal: 300 });
  });

  test('appends a new item', () => {
    const newItem = buildCartItem({ id: 2, instrumentId: 8, lineTotal: 250 });
    const updatedCart = upsertCartItem(cart, newItem);

    expect(updatedCart?.items.map((cartItem) => cartItem.id)).toEqual([1, 2]);
    expect(updatedCart).toMatchObject({ totalItems: 2, subtotal: 350 });
  });

  test('changes a quantity and removes an item before the API answers', () => {
    expect(setCartItemQuantity(cart, 1, 4)).toMatchObject({ totalItems: 4, subtotal: 400 });
    expect(removeCartItem(cart, 1)).toMatchObject({ items: [], totalItems: 0, subtotal: 0 });
  });

  test('keeps an unloaded cart unloaded', () => {
    expect(upsertCartItem(undefined, buildCartItem())).toBeUndefined();
    expect(removeCartItem(undefined, 1)).toBeUndefined();
  });
});

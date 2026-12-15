import { describe, expect, test } from 'vitest';
import { buildInstrument } from '@/shared/testing/fixtures';
import type { Cart, CartItem } from '../interfaces/cart.interface';
import { upsertCartItem } from './cart-cache.utils';

const buildCartItem = (overrides: Partial<CartItem> = {}): CartItem => ({
  id: 1,
  instrumentId: 7,
  quantity: 1,
  lineTotal: 100,
  instrument: buildInstrument({ price: 100 }),
  ...overrides,
});

const cart: Cart = { id: 1, items: [buildCartItem()], totalItems: 1, subtotal: 100 };

describe('upsertCartItem', () => {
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

  test('keeps an unloaded cart unloaded', () => {
    expect(upsertCartItem(undefined, buildCartItem())).toBeUndefined();
  });
});

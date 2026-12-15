import { describe, expect, test } from 'vitest';
import { MAX_QUANTITY_PER_ITEM } from '../../src/domain/carts/constants/cart.constants.ts';
import { CartItemEntity } from '../../src/domain/carts/entities/cart-item.entity.ts';
import { CartEntity } from '../../src/domain/carts/entities/cart.entity.ts';
import { buildInstrument } from './builders.ts';

const emptyCart = () => new CartEntity(1, 'user-1', []);

const cartWithItem = (stock = 5, quantity = 1) =>
  new CartEntity(1, 'user-1', [new CartItemEntity(buildInstrument({ stock }), quantity, 7)]);

describe('CartEntity', () => {
  test('adds instruments and merges repeated ones', () => {
    const cart = emptyCart();
    const guitar = buildInstrument();

    cart.add(guitar);
    cart.add(guitar, 2);

    expect(cart.items).toHaveLength(1);
    expect(cart.totalItems).toBe(3);
    expect(cart.subtotal.toDecimal()).toBe(3000);
  });

  test('refuses more units than the stock', () => {
    const cart = emptyCart();
    expect(() => cart.add(buildInstrument({ stock: 2 }), 3)).toThrow(/Estoque insuficiente/);
  });

  test('refuses sold out and archived instruments', () => {
    expect(() => emptyCart().add(buildInstrument({ stock: 0 }))).toThrow(/esgotado/);
    expect(() => emptyCart().add(buildInstrument({ archivedAt: new Date() }))).toThrow(
      /não está mais à venda/,
    );
  });

  test('limits the units per instrument', () => {
    const cart = emptyCart();
    const guitar = buildInstrument({ stock: 50 });
    expect(() => cart.add(guitar, MAX_QUANTITY_PER_ITEM + 1)).toThrow(/Limite/);
  });

  test('sets absolute quantities and removes items', () => {
    const cart = cartWithItem();

    cart.changeQuantity(7, 4);
    expect(cart.totalItems).toBe(4);

    cart.remove(7);
    expect(cart.isEmpty).toBe(true);
  });

  test('rejects zero and unknown items', () => {
    const cart = cartWithItem();
    expect(() => cart.changeQuantity(7, 0)).toThrow(/maior que zero/);
    expect(() => cart.remove(99)).toThrow(/não encontrado/);
  });

  test('validates every item before checkout', () => {
    expect(() => emptyCart().assertReadyForCheckout()).toThrow(/vazio/);
    expect(() => cartWithItem(1, 2).assertReadyForCheckout()).toThrow(/Estoque insuficiente/);
  });
});

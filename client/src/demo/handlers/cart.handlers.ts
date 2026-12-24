import { http, HttpResponse } from 'msw';
import { MAX_QUANTITY_PER_ITEM } from '@/shared/constants/store-policy.constants';
import { getDb, nextId, saveDb } from '../db/demo-db';
import type { DemoCart, DemoCartItem } from '../interfaces/demo-db.interface';
import { apiPath } from '../utils/api-url.utils';
import { businessRule, notFound } from '../utils/demo-error.utils';
import { lineTotalOf, toCartResponse, toInstrumentResponse } from '../utils/mappers.utils';
import { readJson } from '../utils/request.utils';
import { requireUser } from '../utils/session.utils';

/** The signed-in user's cart, created on first use. */
export const cartOf = (userId: string): DemoCart => {
  const db = getDb();
  let cart = db.carts.find((storedCart) => storedCart.userId === userId);
  if (!cart) {
    cart = { id: nextId(), userId, items: [] };
    db.carts.push(cart);
  }
  return cart;
};

/** Checks a quantity against the per-item limit and the stock, as the API's cart does. */
const assertPurchasable = (instrumentId: number, quantity: number) => {
  const instrument = getDb().instruments.find(
    (storedInstrument) => storedInstrument.id === instrumentId,
  );
  if (!instrument) throw notFound('INSTRUMENT_NOT_FOUND', 'Instrumento não encontrado');
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw businessRule(
      'INVALID_QUANTITY',
      'A quantidade deve ser um número inteiro maior que zero',
    );
  }
  if (quantity > MAX_QUANTITY_PER_ITEM) {
    throw businessRule(
      'QUANTITY_LIMIT',
      `Limite de ${MAX_QUANTITY_PER_ITEM} unidades por instrumento`,
    );
  }
  if (instrument.archivedAt !== null) {
    throw businessRule('INSTRUMENT_UNAVAILABLE', `${instrument.name} não está mais à venda`);
  }
  if (instrument.stock <= 0) {
    throw businessRule('OUT_OF_STOCK', `${instrument.name} está esgotado`);
  }
  if (quantity > instrument.stock) {
    const available =
      instrument.stock === 1 ? 'resta 1 unidade' : `restam ${instrument.stock} unidades`;
    throw businessRule(
      'OUT_OF_STOCK',
      `Estoque insuficiente para ${instrument.name}: ${available}`,
    );
  }
  return instrument;
};

const findCartItem = (cart: DemoCart, id: number) => {
  const cartItem = cart.items.find((storedItem) => storedItem.id === id);
  if (!cartItem) throw notFound('CART_ITEM_NOT_FOUND', 'Item não encontrado no carrinho');
  return cartItem;
};

const toCartItemResponse = (cartItem: DemoCartItem) => {
  const instrument = assertPurchasable(cartItem.instrumentId, cartItem.quantity);
  return {
    ...cartItem,
    lineTotal: lineTotalOf(instrument.price, cartItem.quantity),
    instrument: toInstrumentResponse(instrument),
  };
};

export const cartHandlers = [
  http.get(apiPath('/cart'), () => {
    const cart = cartOf(requireUser().id);
    saveDb();
    return HttpResponse.json(toCartResponse(cart, getDb()));
  }),

  http.post(apiPath('/cart/items'), async ({ request }) => {
    const cart = cartOf(requireUser().id);
    const body = await readJson(request);
    const instrumentId = Number(body.instrumentId);
    const quantity = Number(body.quantity ?? 1);
    const existing = cart.items.find((cartItem) => cartItem.instrumentId === instrumentId);

    assertPurchasable(instrumentId, (existing?.quantity ?? 0) + quantity);
    const cartItem = existing ?? { id: nextId(), instrumentId, quantity: 0 };
    cartItem.quantity += quantity;
    if (!existing) cart.items.push(cartItem);

    saveDb();
    return HttpResponse.json(toCartItemResponse(cartItem), { status: 201 });
  }),

  http.patch(apiPath('/cart/items/:id'), async ({ request, params }) => {
    const cart = cartOf(requireUser().id);
    const cartItem = findCartItem(cart, Number(params.id));
    const body = await readJson(request);
    const quantity = Number(body.quantity);

    assertPurchasable(cartItem.instrumentId, quantity);
    cartItem.quantity = quantity;
    saveDb();
    return HttpResponse.json(toCartItemResponse(cartItem));
  }),

  http.delete(apiPath('/cart/items/:id'), ({ params }) => {
    const cart = cartOf(requireUser().id);
    const cartItem = findCartItem(cart, Number(params.id));
    cart.items = cart.items.filter((storedItem) => storedItem !== cartItem);
    saveDb();
    return new HttpResponse(null, { status: 204 });
  }),

  http.delete(apiPath('/cart'), () => {
    cartOf(requireUser().id).items = [];
    saveDb();
    return new HttpResponse(null, { status: 204 });
  }),
];

import type {
  DemoCart,
  DemoDb,
  DemoInstrument,
  DemoOrder,
  DemoUser,
} from '../interfaces/demo-db.interface';
import { toCents, toReais } from '../rules/money.rules';
import { ORDER_TRANSITIONS } from '../rules/order-status.rules';
import { maxInstallmentsFor, pixPriceOf } from '../rules/pricing.rules';

// Records → the exact JSON the API sends (see server/src/application/*/dtos).

export const toInstrumentResponse = (instrument: DemoInstrument) => {
  const { archivedAt, ...fields } = instrument;
  return {
    ...fields,
    pixPrice: pixPriceOf(instrument.price),
    maxInstallments: maxInstallmentsFor(instrument.price),
    image: instrument.images[0]?.url ?? null,
    archived: archivedAt !== null,
  };
};

export const toUserResponse = ({ password: _password, ...user }: DemoUser) => user;

export const toOrderResponse = (order: DemoOrder) => ({
  ...order,
  nextStatuses: ORDER_TRANSITIONS[order.status],
});

/** Line total of a quantity at a unit price, in reais. */
export const lineTotalOf = (price: number, quantity: number) => toReais(toCents(price) * quantity);

export const toCartResponse = (cart: DemoCart, db: DemoDb) => {
  const items = cart.items.flatMap((cartItem) => {
    const instrument = db.instruments.find((candidate) => candidate.id === cartItem.instrumentId);
    if (!instrument) return [];
    return [
      {
        ...cartItem,
        lineTotal: lineTotalOf(instrument.price, cartItem.quantity),
        instrument: toInstrumentResponse(instrument),
      },
    ];
  });
  const subtotalCents = items.reduce((total, cartItem) => total + toCents(cartItem.lineTotal), 0);

  return {
    id: cart.id,
    items,
    totalItems: items.reduce((total, cartItem) => total + cartItem.quantity, 0),
    subtotal: toReais(subtotalCents),
  };
};

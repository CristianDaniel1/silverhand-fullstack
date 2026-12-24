import type {
  DemoCart,
  DemoDb,
  DemoInstrument,
  DemoOrder,
  DemoReview,
  DemoUser,
} from '../interfaces/demo-db.interface';
import { toCents, toReais } from '../rules/money.rules';
import { ORDER_TRANSITIONS } from '../rules/order-status.rules';
import { maxInstallmentsFor, pixPriceOf } from '../rules/pricing.rules';
import { authorDisplayName } from '../rules/review.rules';

/** An instrument exactly as the API sends it (see the dtos in server/src/application). */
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

/** A review as the API sends it: the author only by first name and last initial. */
export const toReviewResponse = (review: DemoReview, db: DemoDb) => {
  const author = db.users.find((user) => user.id === review.userId);
  return {
    id: review.id,
    rating: review.rating,
    comment: review.comment,
    authorName: authorDisplayName(author?.name ?? 'Cliente'),
    createdAt: review.createdAt,
    updatedAt: review.updatedAt,
  };
};

/** A review of the user's own list: no author, but the instrument it is about. */
export const toAuthoredReviewResponse = (review: DemoReview, db: DemoDb) => {
  const instrument = db.instruments.find(
    (storedInstrument) => storedInstrument.id === review.instrumentId,
  );
  return {
    id: review.id,
    rating: review.rating,
    comment: review.comment,
    createdAt: review.createdAt,
    updatedAt: review.updatedAt,
    instrument: {
      id: review.instrumentId,
      slug: instrument?.slug ?? '',
      name: instrument?.name ?? 'Instrumento removido',
      image: instrument?.images[0]?.url ?? null,
    },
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
    const instrument = db.instruments.find(
      (storedInstrument) => storedInstrument.id === cartItem.instrumentId,
    );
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

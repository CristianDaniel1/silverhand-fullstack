// The API applies these rules; keep in sync with pricing.constants.ts and cart.constants.ts
// in server/src/domain.

/** Orders from this subtotal ship for free, in reais. */
export const FREE_SHIPPING_FROM = 3000;

/** Discount on the products when paying with Pix. */
export const PIX_DISCOUNT_PERCENT = 10;

/** Units of one instrument allowed in a cart (the API refuses more). */
export const MAX_QUANTITY_PER_ITEM = 10;

/** Most interest-free card installments. */
export const MAX_INSTALLMENTS = 10;

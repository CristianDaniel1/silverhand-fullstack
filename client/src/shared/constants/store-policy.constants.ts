// Shown in the header strip. The API applies these rules (see the order quote); keep in sync
// with server/src/domain/orders/constants/pricing.constants.ts.

/** Orders from this subtotal ship for free, in reais. */
export const FREE_SHIPPING_FROM = 3000;

/** Discount on the products when paying with Pix. */
export const PIX_DISCOUNT_PERCENT = 10;

/** Most interest-free card installments. */
export const MAX_INSTALLMENTS = 10;

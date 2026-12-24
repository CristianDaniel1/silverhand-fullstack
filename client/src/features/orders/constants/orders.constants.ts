/** Orders shown at once in the profile. */
export const ORDERS_PAGE_SIZE = 50;

/** Thumbnails shown per order before the "+N" counter. */
export const MAX_ORDER_THUMBNAILS = 3;

/** Rows of the admin orders table. */
export const ADMIN_ORDERS_PAGE_SIZE = 20;

/** Orders shown on the admin dashboard. */
export const RECENT_ORDERS_COUNT = 5;

/** Query param with the status filter of the admin orders table (?status=PAID). */
export const ORDER_STATUS_PARAM = 'status';

/** How long the order lists stay fresh. */
export const ORDERS_STALE_TIME_MS = 60 * 1000;

/** Characters of the order id shown to people ("Pedido #A1B2C3D4"). */
export const ORDER_NUMBER_LENGTH = 8;

/** Name of the URL param that holds the checkout step. */
export const CHECKOUT_STEP_PARAM = 'passo';

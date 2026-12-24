import type { OrderStatus } from '../../orders/constants/order-status.constants.ts';

export const MIN_RATING = 1;

export const MAX_RATING = 5;

/** Longest comment a review may have, in characters. */
export const MAX_REVIEW_COMMENT_LENGTH = 1000;

/** Orders in these statuses prove the purchase: their customers may review the instruments. */
export const REVIEWABLE_ORDER_STATUSES: readonly OrderStatus[] = ['PAID', 'SHIPPED', 'DELIVERED'];

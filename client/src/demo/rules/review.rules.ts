import type { OrderStatus } from '@/shared/interfaces/order-status.interface';
import type { DemoDb, DemoRating, DemoReview } from '../interfaces/demo-db.interface';

/** Limits of a review, the same as the API's (server/src/domain/reviews). */
export const MIN_RATING = 1;
export const MAX_RATING = 5;
export const MAX_REVIEW_COMMENT_LENGTH = 1000;

/** Orders in these statuses prove the purchase, as REVIEWABLE_ORDER_STATUSES on the API. */
const REVIEWABLE_ORDER_STATUSES: OrderStatus[] = ['PAID', 'SHIPPED', 'DELIVERED'];

const RATINGS_HIGH_TO_LOW = [5, 4, 3, 2, 1];

const roundAverage = (average: number) => Math.round(average * 10) / 10;

export const isValidRating = (rating: unknown): rating is number =>
  typeof rating === 'number' &&
  Number.isInteger(rating) &&
  rating >= MIN_RATING &&
  rating <= MAX_RATING;

/** First name and the initial of the last one ("Ana C."), as ReviewEntity.authorDisplayName. */
export const authorDisplayName = (fullName: string): string => {
  const names = fullName.trim().split(/\s+/);
  const firstName = names[0] ?? '';
  const lastName = names.length > 1 ? names.at(-1) : undefined;
  return lastName ? `${firstName} ${lastName.charAt(0).toUpperCase()}.` : firstName;
};

/** Whether the user has a paid order of the instrument (only buyers may review). */
export const hasPurchased = (db: DemoDb, userId: string, instrumentId: number): boolean =>
  db.orders.some(
    (order) =>
      order.userId === userId &&
      REVIEWABLE_ORDER_STATUSES.includes(order.status) &&
      order.items.some((orderItem) => orderItem.instrumentId === instrumentId),
  );

/** Average and count of the given reviews. */
export const ratingOf = (reviews: DemoReview[]): DemoRating => {
  const starSum = reviews.reduce((sum, review) => sum + review.rating, 0);
  return {
    average: reviews.length ? roundAverage(starSum / reviews.length) : 0,
    count: reviews.length,
  };
};

/** Rating overview of an instrument: average, count and reviews per number of stars. */
export const ratingSummaryOf = (reviews: DemoReview[]) => ({
  ...ratingOf(reviews),
  distribution: RATINGS_HIGH_TO_LOW.map((rating) => ({
    rating,
    count: reviews.filter((review) => review.rating === rating).length,
  })),
});

/** Recalculates the rating kept on an instrument after its reviews change. */
export const refreshInstrumentRating = (db: DemoDb, instrumentId: number) => {
  const instrument = db.instruments.find(
    (storedInstrument) => storedInstrument.id === instrumentId,
  );
  if (!instrument) return;

  const reviews = db.reviews.filter((review) => review.instrumentId === instrumentId);
  instrument.rating = ratingOf(reviews);
};

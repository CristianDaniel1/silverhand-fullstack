import type { RatingCount } from './rating-count.interface.ts';

/** Overview of the reviews of an instrument. */
export interface RatingSummary {
  /** Average rating with one decimal place; 0 when there are no reviews. */
  average: number;
  count: number;
  /** One entry per rating, from 5 stars down to 1, including ratings nobody gave. */
  distribution: RatingCount[];
}

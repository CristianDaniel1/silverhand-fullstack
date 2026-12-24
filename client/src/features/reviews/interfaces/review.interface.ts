import type { Page } from '@/shared/interfaces/page.interface';

/** A customer's review, as the store shows it. */
export interface Review {
  id: number;
  rating: number;
  comment: string | null;
  /** First name and last initial, such as "Ana C.". */
  authorName: string;
  createdAt: string;
  updatedAt: string;
}

/** How many reviews gave a number of stars. */
export interface RatingCount {
  rating: number;
  count: number;
}

export interface RatingSummary {
  /** Average with one decimal place; 0 when there are no reviews. */
  average: number;
  count: number;
  /** From 5 stars down to 1. */
  distribution: RatingCount[];
}

/** One page of an instrument's reviews and the overview of all of them. */
export interface InstrumentReviewsPage {
  summary: RatingSummary;
  reviews: Page<Review>;
}

/** The instrument of a review in its author's list. */
export interface ReviewedInstrument {
  id: number;
  slug: string;
  name: string;
  image: string | null;
}

/** A review in the profile's list, with the instrument it is about. */
export interface AuthoredReview {
  id: number;
  rating: number;
  comment: string | null;
  createdAt: string;
  updatedAt: string;
  instrument: ReviewedInstrument;
}

/** Whether the signed-in user may review the instrument and what they already wrote. */
export interface MyReview {
  canReview: boolean;
  review: Review | null;
}

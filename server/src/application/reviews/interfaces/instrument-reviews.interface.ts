import type { ReviewEntity } from '../../../domain/reviews/entities/review.entity.ts';
import type { RatingSummary } from '../../../domain/reviews/interfaces/rating-summary.interface.ts';
import type { Page } from '../../../domain/shared/interfaces/page.interface.ts';

/** A page of an instrument's reviews and the overview of all of them. */
export interface InstrumentReviews {
  summary: RatingSummary;
  page: Page<ReviewEntity>;
}

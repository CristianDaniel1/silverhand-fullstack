import type { ReviewEntity } from '../../../domain/reviews/entities/review.entity.ts';

/** Whether a user may review an instrument and the review they already wrote, if any. */
export interface ReviewEligibility {
  canReview: boolean;
  review: ReviewEntity | null;
}

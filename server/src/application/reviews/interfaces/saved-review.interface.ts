import type { ReviewEntity } from '../../../domain/reviews/entities/review.entity.ts';

export interface SavedReview {
  review: ReviewEntity;
  /** True when the review was created, false when an existing one was edited. */
  isNew: boolean;
}

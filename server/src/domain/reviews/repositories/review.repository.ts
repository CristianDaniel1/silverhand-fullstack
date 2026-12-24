import type { Page } from '../../shared/interfaces/page.interface.ts';
import type { Pagination } from '../../shared/interfaces/pagination.interface.ts';
import type { ReviewEntity } from '../entities/review.entity.ts';
import type { AuthoredReview } from '../interfaces/authored-review.interface.ts';
import type { NewReview } from '../interfaces/new-review.interface.ts';
import type { RatingSummary } from '../interfaces/rating-summary.interface.ts';
import type { ReviewData } from '../interfaces/review-data.interface.ts';
import type { ReviewFilters } from '../interfaces/review-filters.interface.ts';

/**
 * Reviews of the instruments. Every write also refreshes the rating kept on the instrument
 * (average and count), so listings never have to aggregate reviews.
 */
export abstract class ReviewRepository {
  /** Reviews of an instrument, newest first. */
  abstract findPage(filters: ReviewFilters): Promise<Page<ReviewEntity>>;
  /** Reviews written by a user, newest first, with their instruments. */
  abstract findPageOfAuthor(userId: string, pagination: Pagination): Promise<Page<AuthoredReview>>;
  abstract findByAuthor(userId: string, instrumentId: number): Promise<ReviewEntity | null>;
  abstract getSummary(instrumentId: number): Promise<RatingSummary>;
  abstract create(review: NewReview): Promise<ReviewEntity>;
  abstract update(id: number, data: ReviewData): Promise<ReviewEntity>;
  abstract delete(id: number): Promise<void>;
}

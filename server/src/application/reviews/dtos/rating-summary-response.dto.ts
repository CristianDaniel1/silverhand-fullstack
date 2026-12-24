import type { RatingCount } from '../../../domain/reviews/interfaces/rating-count.interface.ts';
import type { RatingSummary } from '../../../domain/reviews/interfaces/rating-summary.interface.ts';

export class RatingSummaryResponseDto {
  private constructor(
    public readonly average: number,
    public readonly count: number,
    /** From 5 stars down to 1. */
    public readonly distribution: RatingCount[],
  ) {}

  static fromSummary(summary: RatingSummary): RatingSummaryResponseDto {
    return new RatingSummaryResponseDto(
      summary.average,
      summary.count,
      summary.distribution.map((ratingCount) => ({ ...ratingCount })),
    );
  }
}

import type { AuthoredReview } from '../../../domain/reviews/interfaces/authored-review.interface.ts';
import type { ReviewedInstrument } from '../../../domain/reviews/interfaces/reviewed-instrument.interface.ts';

/** A review in its author's list: no author name, but the instrument it is about. */
export class AuthoredReviewResponseDto {
  private constructor(
    public readonly id: number,
    public readonly rating: number,
    public readonly comment: string | null,
    public readonly createdAt: string,
    public readonly updatedAt: string,
    public readonly instrument: ReviewedInstrument,
  ) {}

  static fromAuthoredReview({ review, instrument }: AuthoredReview): AuthoredReviewResponseDto {
    return new AuthoredReviewResponseDto(
      review.id,
      review.rating,
      review.comment,
      review.createdAt.toISOString(),
      review.updatedAt.toISOString(),
      { ...instrument },
    );
  }
}

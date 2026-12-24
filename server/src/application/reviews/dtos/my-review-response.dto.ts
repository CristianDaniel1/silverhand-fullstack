import type { ReviewEligibility } from '../interfaces/review-eligibility.interface.ts';
import { ReviewResponseDto } from './review-response.dto.ts';

export class MyReviewResponseDto {
  private constructor(
    /** Whether the user bought the instrument and so may review it. */
    public readonly canReview: boolean,
    public readonly review: ReviewResponseDto | null,
  ) {}

  static fromEligibility({ canReview, review }: ReviewEligibility): MyReviewResponseDto {
    return new MyReviewResponseDto(canReview, review && ReviewResponseDto.fromEntity(review));
  }
}

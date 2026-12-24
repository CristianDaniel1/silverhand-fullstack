import type { ReviewEntity } from '../../../domain/reviews/entities/review.entity.ts';

export class ReviewResponseDto {
  private constructor(
    public readonly id: number,
    public readonly rating: number,
    public readonly comment: string | null,
    /** First name and last initial, e.g. "Ana C.". */
    public readonly authorName: string,
    public readonly createdAt: string,
    public readonly updatedAt: string,
  ) {}

  static fromEntity(review: ReviewEntity): ReviewResponseDto {
    return new ReviewResponseDto(
      review.id,
      review.rating,
      review.comment,
      review.authorDisplayName,
      review.createdAt.toISOString(),
      review.updatedAt.toISOString(),
    );
  }
}

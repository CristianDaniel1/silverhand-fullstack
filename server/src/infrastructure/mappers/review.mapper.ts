import { ReviewEntity } from '../../domain/reviews/entities/review.entity.ts';
import type { AuthoredReview } from '../../domain/reviews/interfaces/authored-review.interface.ts';
import type { AuthoredReviewRow, ReviewRow } from '../interfaces/prisma-rows.interface.ts';

export class ReviewMapper {
  static toEntity(row: ReviewRow): ReviewEntity {
    return new ReviewEntity({
      id: row.id,
      instrumentId: row.instrumentId,
      userId: row.userId,
      authorName: row.user.name,
      rating: row.rating,
      comment: row.comment,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    });
  }

  static toAuthoredReview(row: AuthoredReviewRow): AuthoredReview {
    const { instrument } = row;
    return {
      review: ReviewMapper.toEntity(row),
      instrument: {
        id: instrument.id,
        slug: instrument.slug,
        name: instrument.name,
        image: instrument.images[0]?.url ?? null,
      },
    };
  }
}

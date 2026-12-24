import type { ReviewRepository } from '../../../domain/reviews/repositories/review.repository.ts';
import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { UserEntity } from '../../../domain/users/entities/user.entity.ts';

export interface DeleteReviewUseCase {
  execute(user: UserEntity, instrumentId: number): Promise<void>;
}

/** Removes the user's own review of an instrument. */
export class DeleteReview implements DeleteReviewUseCase {
  constructor(private readonly reviewRepository: ReviewRepository) {}

  async execute(user: UserEntity, instrumentId: number): Promise<void> {
    const review = await this.reviewRepository.findByAuthor(user.id, instrumentId);
    if (!review) throw CustomError.notFound('REVIEW_NOT_FOUND', 'Avaliação não encontrada');

    await this.reviewRepository.delete(review.id);
  }
}

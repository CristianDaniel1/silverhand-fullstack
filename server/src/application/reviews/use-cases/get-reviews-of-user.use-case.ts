import type { AuthoredReview } from '../../../domain/reviews/interfaces/authored-review.interface.ts';
import type { ReviewRepository } from '../../../domain/reviews/repositories/review.repository.ts';
import type { Page } from '../../../domain/shared/interfaces/page.interface.ts';
import type { UserEntity } from '../../../domain/users/entities/user.entity.ts';
import type { PaginationDto } from '../../shared/dtos/pagination.dto.ts';

export interface GetReviewsOfUserUseCase {
  execute(user: UserEntity, pagination: PaginationDto): Promise<Page<AuthoredReview>>;
}

/** The reviews the user wrote, newest first, for their profile. */
export class GetReviewsOfUser implements GetReviewsOfUserUseCase {
  constructor(private readonly reviewRepository: ReviewRepository) {}

  execute(user: UserEntity, pagination: PaginationDto): Promise<Page<AuthoredReview>> {
    return this.reviewRepository.findPageOfAuthor(user.id, pagination);
  }
}

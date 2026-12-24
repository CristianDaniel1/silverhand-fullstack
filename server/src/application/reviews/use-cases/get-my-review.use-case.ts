import type { OrderRepository } from '../../../domain/orders/repositories/order.repository.ts';
import { REVIEWABLE_ORDER_STATUSES } from '../../../domain/reviews/constants/review.constants.ts';
import type { ReviewRepository } from '../../../domain/reviews/repositories/review.repository.ts';
import type { UserEntity } from '../../../domain/users/entities/user.entity.ts';
import type { ReviewEligibility } from '../interfaces/review-eligibility.interface.ts';

export interface GetMyReviewUseCase {
  execute(user: UserEntity, instrumentId: number): Promise<ReviewEligibility>;
}

/** Tells the store whether to offer the review form and what the user already wrote. */
export class GetMyReview implements GetMyReviewUseCase {
  constructor(
    private readonly reviewRepository: ReviewRepository,
    private readonly orderRepository: OrderRepository,
  ) {}

  async execute(user: UserEntity, instrumentId: number): Promise<ReviewEligibility> {
    const [review, canReview] = await Promise.all([
      this.reviewRepository.findByAuthor(user.id, instrumentId),
      this.orderRepository.hasPurchased(user.id, instrumentId, REVIEWABLE_ORDER_STATUSES),
    ]);
    return { canReview, review };
  }
}

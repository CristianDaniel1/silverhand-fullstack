import type { InstrumentRepository } from '../../../domain/instruments/repositories/instrument.repository.ts';
import type { OrderRepository } from '../../../domain/orders/repositories/order.repository.ts';
import { REVIEWABLE_ORDER_STATUSES } from '../../../domain/reviews/constants/review.constants.ts';
import { ReviewEntity } from '../../../domain/reviews/entities/review.entity.ts';
import type { ReviewData } from '../../../domain/reviews/interfaces/review-data.interface.ts';
import type { ReviewRepository } from '../../../domain/reviews/repositories/review.repository.ts';
import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { UserEntity } from '../../../domain/users/entities/user.entity.ts';
import type { SaveReviewDto } from '../dtos/save-review.dto.ts';
import type { SavedReview } from '../interfaces/saved-review.interface.ts';

export interface SaveReviewUseCase {
  execute(user: UserEntity, instrumentId: number, dto: SaveReviewDto): Promise<SavedReview>;
}

/**
 * Creates the user's review of an instrument, or edits it if they already wrote one.
 * Only customers with a paid order of the instrument may review it.
 */
export class SaveReview implements SaveReviewUseCase {
  constructor(
    private readonly instrumentRepository: InstrumentRepository,
    private readonly reviewRepository: ReviewRepository,
    private readonly orderRepository: OrderRepository,
  ) {}

  async execute(user: UserEntity, instrumentId: number, dto: SaveReviewDto): Promise<SavedReview> {
    ReviewEntity.assertValidRating(dto.rating);

    const instrument = await this.instrumentRepository.findById(instrumentId);
    if (!instrument || instrument.isArchived) {
      throw CustomError.notFound('INSTRUMENT_NOT_FOUND', 'Instrumento não encontrado');
    }

    const hasPurchased = await this.orderRepository.hasPurchased(
      user.id,
      instrumentId,
      REVIEWABLE_ORDER_STATUSES,
    );
    if (!hasPurchased) {
      throw CustomError.businessRule(
        'REVIEW_NOT_ALLOWED',
        'Só quem comprou este instrumento pode avaliá-lo',
      );
    }

    const data: ReviewData = { rating: dto.rating, comment: dto.comment?.trim() || null };
    const existing = await this.reviewRepository.findByAuthor(user.id, instrumentId);

    if (existing) {
      const review = await this.reviewRepository.update(existing.id, data);
      return { review, isNew: false };
    }

    const review = await this.reviewRepository.create({ ...data, instrumentId, userId: user.id });
    return { review, isNew: true };
  }
}

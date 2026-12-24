import type {
  DeleteReviewUseCase,
  GetInstrumentReviewsUseCase,
  GetMyReviewUseCase,
  GetReviewsOfUserUseCase,
  SaveReviewUseCase,
} from '../../../application/reviews/use-cases/index.ts';

export interface ReviewUseCases {
  getInstrumentReviews: GetInstrumentReviewsUseCase;
  getMyReview: GetMyReviewUseCase;
  saveReview: SaveReviewUseCase;
  deleteReview: DeleteReviewUseCase;
  getReviewsOfUser: GetReviewsOfUserUseCase;
}

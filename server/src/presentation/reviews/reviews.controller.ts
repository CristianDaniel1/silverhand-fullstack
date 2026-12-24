import type { Request, Response } from 'express';
import { AuthoredReviewResponseDto } from '../../application/reviews/dtos/authored-review-response.dto.ts';
import { InstrumentReviewsResponseDto } from '../../application/reviews/dtos/instrument-reviews-response.dto.ts';
import { MyReviewResponseDto } from '../../application/reviews/dtos/my-review-response.dto.ts';
import { ReviewResponseDto } from '../../application/reviews/dtos/review-response.dto.ts';
import { PaginationResponseDto } from '../../application/shared/dtos/pagination-response.dto.ts';
import { BaseController } from '../shared/controllers/base.controller.ts';
import { PaginationQuerySchema } from '../shared/schemas/pagination.validator.ts';
import type { ReviewUseCases } from './interfaces/review-use-cases.interface.ts';
import { ReviewParamsSchema } from './schemas/review-params.validator.ts';
import { SaveReviewSchema } from './schemas/save-review.validator.ts';

export class ReviewsController extends BaseController {
  constructor(private readonly useCases: ReviewUseCases) {
    super();
  }

  getInstrumentReviews = async (req: Request, res: Response) => {
    const { instrumentId } = ReviewParamsSchema.parse(req.params);
    const pagination = PaginationQuerySchema.parse(req.query);
    const result = await this.useCases.getInstrumentReviews.execute(instrumentId, pagination);

    res.status(200).json(InstrumentReviewsResponseDto.fromResult(result, pagination));
  };

  getMyReview = async (req: Request, res: Response) => {
    const user = this.getAuthenticatedUser(req);
    const { instrumentId } = ReviewParamsSchema.parse(req.params);
    const eligibility = await this.useCases.getMyReview.execute(user, instrumentId);

    res.status(200).json(MyReviewResponseDto.fromEligibility(eligibility));
  };

  saveReview = async (req: Request, res: Response) => {
    const user = this.getAuthenticatedUser(req);
    const { instrumentId } = ReviewParamsSchema.parse(req.params);
    const dto = SaveReviewSchema.parse(req.body);
    const { review, isNew } = await this.useCases.saveReview.execute(user, instrumentId, dto);

    res.status(isNew ? 201 : 200).json(ReviewResponseDto.fromEntity(review));
  };

  deleteReview = async (req: Request, res: Response) => {
    const user = this.getAuthenticatedUser(req);
    const { instrumentId } = ReviewParamsSchema.parse(req.params);
    await this.useCases.deleteReview.execute(user, instrumentId);

    res.status(204).end();
  };

  getReviewsOfUser = async (req: Request, res: Response) => {
    const user = this.getAuthenticatedUser(req);
    const pagination = PaginationQuerySchema.parse(req.query);
    const page = await this.useCases.getReviewsOfUser.execute(user, pagination);

    res
      .status(200)
      .json(
        PaginationResponseDto.fromPage(
          page,
          pagination,
          AuthoredReviewResponseDto.fromAuthoredReview,
        ),
      );
  };
}

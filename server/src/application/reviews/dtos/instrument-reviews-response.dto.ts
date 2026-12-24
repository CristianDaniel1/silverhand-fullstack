import type { PaginationDto } from '../../shared/dtos/pagination.dto.ts';
import { PaginationResponseDto } from '../../shared/dtos/pagination-response.dto.ts';
import type { InstrumentReviews } from '../interfaces/instrument-reviews.interface.ts';
import { RatingSummaryResponseDto } from './rating-summary-response.dto.ts';
import { ReviewResponseDto } from './review-response.dto.ts';

export class InstrumentReviewsResponseDto {
  private constructor(
    public readonly summary: RatingSummaryResponseDto,
    public readonly reviews: PaginationResponseDto<ReviewResponseDto>,
  ) {}

  static fromResult(
    { summary, page }: InstrumentReviews,
    pagination: PaginationDto,
  ): InstrumentReviewsResponseDto {
    return new InstrumentReviewsResponseDto(
      RatingSummaryResponseDto.fromSummary(summary),
      PaginationResponseDto.fromPage(page, pagination, ReviewResponseDto.fromEntity),
    );
  }
}

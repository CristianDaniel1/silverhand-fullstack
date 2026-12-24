import type { InstrumentRepository } from '../../../domain/instruments/repositories/instrument.repository.ts';
import type { ReviewRepository } from '../../../domain/reviews/repositories/review.repository.ts';
import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { PaginationDto } from '../../shared/dtos/pagination.dto.ts';
import type { InstrumentReviews } from '../interfaces/instrument-reviews.interface.ts';

export interface GetInstrumentReviewsUseCase {
  execute(instrumentId: number, pagination: PaginationDto): Promise<InstrumentReviews>;
}

/** Public reviews of an instrument, newest first, with the rating overview. */
export class GetInstrumentReviews implements GetInstrumentReviewsUseCase {
  constructor(
    private readonly instrumentRepository: InstrumentRepository,
    private readonly reviewRepository: ReviewRepository,
  ) {}

  async execute(instrumentId: number, pagination: PaginationDto): Promise<InstrumentReviews> {
    const instrument = await this.instrumentRepository.findById(instrumentId);
    if (!instrument || instrument.isArchived) {
      throw CustomError.notFound('INSTRUMENT_NOT_FOUND', 'Instrumento não encontrado');
    }

    const [summary, page] = await Promise.all([
      this.reviewRepository.getSummary(instrumentId),
      this.reviewRepository.findPage({ ...pagination, instrumentId }),
    ]);
    return { summary, page };
  }
}

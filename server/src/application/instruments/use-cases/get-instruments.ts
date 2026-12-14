import type { InstrumentEntity } from '../../../domain/entities/instrument.entity';
import type { InstrumentRepository } from '../../../domain/repositories/instrument.repository';
import type { PaginationResponseDto } from '../dtos/pagination-response.dto';
import type { PaginationDto } from '../dtos/pagination.dto';

export interface GetInstrumentsUseCase {
  execute(paginationDto: PaginationDto): Promise<PaginationResponseDto<InstrumentEntity>>;
}

export class GetInstruments implements GetInstrumentsUseCase {
  constructor(private readonly repository: InstrumentRepository) {}

  execute(paginationDto: PaginationDto): Promise<PaginationResponseDto<InstrumentEntity>> {
    return this.repository.getAll(paginationDto);
  }
}

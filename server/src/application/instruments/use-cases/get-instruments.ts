import type { InstrumentEntity } from '../../../domain/entities/instrument.entity.ts';
import type { InstrumentRepository } from '../../../domain/repositories/instrument.repository.ts';
import type { PaginationResponseDto } from '../dtos/pagination-response.dto.ts';
import type { PaginationDto } from '../dtos/pagination.dto.ts';

export interface GetInstrumentsUseCase {
  execute(paginationDto: PaginationDto): Promise<PaginationResponseDto<InstrumentEntity>>;
}

export class GetInstruments implements GetInstrumentsUseCase {
  constructor(private readonly repository: InstrumentRepository) {}

  execute(paginationDto: PaginationDto): Promise<PaginationResponseDto<InstrumentEntity>> {
    return this.repository.getAll(paginationDto);
  }
}

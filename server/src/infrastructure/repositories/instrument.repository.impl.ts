import type { CreateInstrumentDto } from '../../application/instruments/dtos/create-Instrument.dto.ts';
import type { PaginationDto } from '../../application/instruments/dtos/pagination.dto.ts';
import type { UpdateInstrumentDto } from '../../application/instruments/dtos/update-instrument.dto.ts';
import type { InstrumentDatasource } from '../../domain/datasources/instrument.datasource.ts';
import type { InstrumentEntity } from '../../domain/entities/instrument.entity.ts';
import type { InstrumentRepository } from '../../domain/repositories/instrument.repository.ts';
import type { PaginationResponseDto } from '../../application/instruments/dtos/pagination-response.dto.ts';

export class InstrumentRepositoryImpl implements InstrumentRepository {
  constructor(private readonly datasource: InstrumentDatasource) {}

  create(createInstrumentDto: CreateInstrumentDto): Promise<InstrumentEntity> {
    return this.datasource.create(createInstrumentDto);
  }
  getAll(paginationDto: PaginationDto): Promise<PaginationResponseDto<InstrumentEntity>> {
    return this.datasource.getAll(paginationDto);
  }
  findById(id: number): Promise<InstrumentEntity> {
    return this.datasource.findById(id);
  }
  updateById(updateInstrumentDto: UpdateInstrumentDto): Promise<InstrumentEntity> {
    return this.datasource.updateById(updateInstrumentDto);
  }
  deleteById(id: number): Promise<InstrumentEntity> {
    return this.datasource.deleteById(id);
  }
}

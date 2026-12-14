import type { CreateInstrumentDto } from '../../application/instruments/dtos/create-Instrument.dto';
import type { PaginationDto } from '../../application/instruments/dtos/pagination.dto';
import type { UpdateInstrumentDto } from '../../application/instruments/dtos/update-instrument.dto';
import type { PaginationResponseDto } from '../../application/instruments/dtos/pagination-response.dto';
import type { InstrumentEntity } from '../entities/instrument.entity';

export abstract class InstrumentDatasource {
  abstract create(createInstrumentDto: CreateInstrumentDto): Promise<InstrumentEntity>;
  abstract getAll(paginationDto: PaginationDto): Promise<PaginationResponseDto<InstrumentEntity>>;
  abstract findById(id: number): Promise<InstrumentEntity>;
  abstract updateById(updateInstrumentDto: UpdateInstrumentDto): Promise<InstrumentEntity>;
  abstract deleteById(id: number): Promise<InstrumentEntity>;
}

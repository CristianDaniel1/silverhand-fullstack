import type { InstrumentEntity } from '../../../domain/entities/instrument.entity.ts';
import type { InstrumentRepository } from '../../../domain/repositories/instrument.repository.ts';
import type { CreateInstrumentDto } from '../dtos/create-Instrument.dto.ts';

export interface CreateInstrumentUseCase {
  execute(dto: CreateInstrumentDto): Promise<InstrumentEntity>;
}

export class CreateInstrument implements CreateInstrumentUseCase {
  constructor(private readonly repository: InstrumentRepository) {}

  execute(dto: CreateInstrumentDto): Promise<InstrumentEntity> {
    return this.repository.create(dto);
  }
}

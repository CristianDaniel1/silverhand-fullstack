import type { InstrumentEntity } from '../../../domain/entities/instrument.entity.ts';
import type { InstrumentRepository } from '../../../domain/repositories/instrument.repository.ts';

export interface DeleteInstrumentUseCase {
  execute(id: number): Promise<InstrumentEntity>;
}

export class DeleteInstrument implements DeleteInstrumentUseCase {
  constructor(private readonly repository: InstrumentRepository) {}

  execute(id: number): Promise<InstrumentEntity> {
    return this.repository.deleteById(id);
  }
}

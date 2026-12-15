import type { InstrumentEntity } from '../../../domain/instruments/entities/instrument.entity.ts';
import type { InstrumentRepository } from '../../../domain/instruments/repositories/instrument.repository.ts';
import { CustomError } from '../../../domain/shared/errors/custom.error.ts';

export interface RestoreInstrumentUseCase {
  execute(id: number): Promise<InstrumentEntity>;
}

/** Puts an archived instrument back in the catalog. */
export class RestoreInstrument implements RestoreInstrumentUseCase {
  constructor(private readonly instrumentRepository: InstrumentRepository) {}

  async execute(id: number): Promise<InstrumentEntity> {
    const instrument = await this.instrumentRepository.findById(id);
    if (!instrument) {
      throw CustomError.notFound('INSTRUMENT_NOT_FOUND', 'Instrumento não encontrado');
    }

    return this.instrumentRepository.setArchived(id, null);
  }
}

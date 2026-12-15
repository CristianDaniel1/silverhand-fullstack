import type { InstrumentEntity } from '../../../domain/instruments/entities/instrument.entity.ts';
import type { InstrumentRepository } from '../../../domain/instruments/repositories/instrument.repository.ts';
import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { Clock } from '../../ports/clock.port.ts';

export interface ArchiveInstrumentUseCase {
  execute(id: number): Promise<InstrumentEntity>;
}

/** Removes an instrument from the catalog while keeping it in past orders. */
export class ArchiveInstrument implements ArchiveInstrumentUseCase {
  constructor(
    private readonly instrumentRepository: InstrumentRepository,
    private readonly clock: Clock,
  ) {}

  async execute(id: number): Promise<InstrumentEntity> {
    const instrument = await this.instrumentRepository.findById(id);
    if (!instrument) {
      throw CustomError.notFound('INSTRUMENT_NOT_FOUND', 'Instrumento não encontrado');
    }

    return this.instrumentRepository.setArchived(id, this.clock.now());
  }
}

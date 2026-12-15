import type { InstrumentEntity } from '../../../domain/instruments/entities/instrument.entity.ts';
import type { InstrumentRepository } from '../../../domain/instruments/repositories/instrument.repository.ts';
import { CustomError } from '../../../domain/shared/errors/custom.error.ts';

export interface GetInstrumentUseCase {
  execute(idOrSlug: string): Promise<InstrumentEntity>;
}

/** Finds a catalog instrument by numeric id or slug. Archived ones are hidden. */
export class GetInstrument implements GetInstrumentUseCase {
  constructor(private readonly instrumentRepository: InstrumentRepository) {}

  /** @param idOrSlug - "42" or "guitarra-fender-stratocaster". */
  async execute(idOrSlug: string): Promise<InstrumentEntity> {
    const isNumericId = /^\d+$/.test(idOrSlug);
    const instrument = isNumericId
      ? await this.instrumentRepository.findById(Number(idOrSlug))
      : await this.instrumentRepository.findBySlug(idOrSlug);

    if (!instrument || instrument.isArchived) {
      throw CustomError.notFound('INSTRUMENT_NOT_FOUND', 'Instrumento não encontrado');
    }
    return instrument;
  }
}

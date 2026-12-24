import type { InstrumentEntity } from '../../../domain/instruments/entities/instrument.entity.ts';
import type { InstrumentRepository } from '../../../domain/instruments/repositories/instrument.repository.ts';
import { CustomError } from '../../../domain/shared/errors/custom.error.ts';

/** Longer numbers do not fit the id column, so they match no instrument. */
const NUMERIC_ID_PATTERN = /^\d{1,9}$/;

export interface GetInstrumentOptions {
  /** Admins also find archived instruments (to edit or restore them). */
  includeArchived?: boolean;
}

export interface GetInstrumentUseCase {
  execute(idOrSlug: string, options?: GetInstrumentOptions): Promise<InstrumentEntity>;
}

/** Finds a catalog instrument by numeric id or slug. Archived ones are hidden unless asked for. */
export class GetInstrument implements GetInstrumentUseCase {
  constructor(private readonly instrumentRepository: InstrumentRepository) {}

  /** @param idOrSlug - "42" or "guitarra-fender-stratocaster". */
  async execute(
    idOrSlug: string,
    { includeArchived = false }: GetInstrumentOptions = {},
  ): Promise<InstrumentEntity> {
    const isNumericId = NUMERIC_ID_PATTERN.test(idOrSlug);
    const instrument = isNumericId
      ? await this.instrumentRepository.findById(Number(idOrSlug))
      : await this.instrumentRepository.findBySlug(idOrSlug);

    const isHidden = instrument?.isArchived && !includeArchived;
    if (!instrument || isHidden) {
      throw CustomError.notFound('INSTRUMENT_NOT_FOUND', 'Instrumento não encontrado');
    }
    return instrument;
  }
}

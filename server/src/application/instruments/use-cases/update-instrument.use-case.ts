import { InstrumentEntity } from '../../../domain/instruments/entities/instrument.entity.ts';
import type { InstrumentData } from '../../../domain/instruments/interfaces/instrument-data.interface.ts';
import type { InstrumentRepository } from '../../../domain/instruments/repositories/instrument.repository.ts';
import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import { Money } from '../../../domain/shared/value-objects/money.value-object.ts';
import type { UpdateInstrumentDto } from '../dtos/update-instrument.dto.ts';

export interface UpdateInstrumentUseCase {
  execute(id: number, dto: UpdateInstrumentDto): Promise<InstrumentEntity>;
}

/** Updates an instrument; a new name also gives it a new slug. */
export class UpdateInstrument implements UpdateInstrumentUseCase {
  constructor(private readonly instrumentRepository: InstrumentRepository) {}

  async execute(id: number, { price, ...dto }: UpdateInstrumentDto): Promise<InstrumentEntity> {
    const instrument = await this.instrumentRepository.findById(id);
    if (!instrument) {
      throw CustomError.notFound('INSTRUMENT_NOT_FOUND', 'Instrumento não encontrado');
    }

    const data: Partial<InstrumentData> = { ...dto };
    if (price !== undefined) data.price = Money.fromDecimal(price);

    if (dto.name) {
      const slug = InstrumentEntity.createSlug(dto.name);
      const isNameTaken = await this.instrumentRepository.isNameTaken(dto.name, slug, id);
      if (isNameTaken) {
        throw CustomError.conflict(
          'INSTRUMENT_EXISTS',
          `Já existe um instrumento com o nome ${dto.name} ou equivalente`,
        );
      }
      data.slug = slug;
    }

    return this.instrumentRepository.update(id, data);
  }
}

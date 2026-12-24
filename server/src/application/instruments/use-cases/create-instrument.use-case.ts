import { InstrumentEntity } from '../../../domain/instruments/entities/instrument.entity.ts';
import type { InstrumentRepository } from '../../../domain/instruments/repositories/instrument.repository.ts';
import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import { Money } from '../../../domain/shared/value-objects/money.value-object.ts';
import type { CreateInstrumentDto } from '../dtos/create-instrument.dto.ts';

export interface CreateInstrumentUseCase {
  execute(dto: CreateInstrumentDto): Promise<InstrumentEntity>;
}

export class CreateInstrument implements CreateInstrumentUseCase {
  constructor(private readonly instrumentRepository: InstrumentRepository) {}

  async execute({ images = [], price, ...dto }: CreateInstrumentDto): Promise<InstrumentEntity> {
    const slug = InstrumentEntity.createSlug(dto.name);
    const isNameTaken = await this.instrumentRepository.isNameTaken(dto.name, slug);
    if (isNameTaken) {
      throw CustomError.conflict(
        'INSTRUMENT_EXISTS',
        `Já existe um instrumento com o nome ${dto.name} ou equivalente`,
      );
    }

    return this.instrumentRepository.create(
      { ...dto, price: Money.fromDecimal(price), slug },
      images,
    );
  }
}

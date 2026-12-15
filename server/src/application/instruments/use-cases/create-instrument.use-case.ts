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
    const nameExists = await this.instrumentRepository.existsWithName(dto.name);
    if (nameExists) {
      throw CustomError.conflict(
        'INSTRUMENT_EXISTS',
        `Já existe um instrumento chamado ${dto.name}`,
      );
    }

    return this.instrumentRepository.create(
      { ...dto, price: Money.fromDecimal(price), slug: InstrumentEntity.createSlug(dto.name) },
      images,
    );
  }
}

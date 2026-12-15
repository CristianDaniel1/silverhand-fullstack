import type { InstrumentEntity } from '../../../domain/instruments/entities/instrument.entity.ts';
import type { InstrumentRepository } from '../../../domain/instruments/repositories/instrument.repository.ts';
import type { Page } from '../../../domain/shared/interfaces/page.interface.ts';
import { Money } from '../../../domain/shared/value-objects/money.value-object.ts';
import type { GetInstrumentsDto } from '../dtos/get-instruments.dto.ts';

export interface GetInstrumentsUseCase {
  execute(dto: GetInstrumentsDto): Promise<Page<InstrumentEntity>>;
}

/** Catalog listing with filters, search, sorting and pagination. Archived ones are hidden. */
export class GetInstruments implements GetInstrumentsUseCase {
  constructor(private readonly instrumentRepository: InstrumentRepository) {}

  private static toMoney(price?: number): Money | undefined {
    if (price === undefined) return undefined;
    return Money.fromDecimal(price);
  }

  execute({ minPrice, maxPrice, ...filters }: GetInstrumentsDto): Promise<Page<InstrumentEntity>> {
    return this.instrumentRepository.findMany({
      ...filters,
      minPrice: GetInstruments.toMoney(minPrice),
      maxPrice: GetInstruments.toMoney(maxPrice),
    });
  }
}

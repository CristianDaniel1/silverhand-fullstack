import type { InstrumentRepository } from '../../../domain/instruments/repositories/instrument.repository.ts';

export interface GetBrandsUseCase {
  execute(): Promise<string[]>;
}

/** Brands with at least one instrument for sale. */
export class GetBrands implements GetBrandsUseCase {
  constructor(private readonly instrumentRepository: InstrumentRepository) {}

  execute(): Promise<string[]> {
    return this.instrumentRepository.findBrands();
  }
}

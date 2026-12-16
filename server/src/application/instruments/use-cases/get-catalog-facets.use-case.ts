import type { CatalogFacets } from '../../../domain/instruments/interfaces/catalog-facets.interface.ts';
import type { InstrumentRepository } from '../../../domain/instruments/repositories/instrument.repository.ts';

export interface GetCatalogFacetsUseCase {
  execute(): Promise<CatalogFacets>;
}

/** Brands and price range of the instruments for sale, for the catalog filters. */
export class GetCatalogFacets implements GetCatalogFacetsUseCase {
  constructor(private readonly instrumentRepository: InstrumentRepository) {}

  execute(): Promise<CatalogFacets> {
    return this.instrumentRepository.findFacets();
  }
}

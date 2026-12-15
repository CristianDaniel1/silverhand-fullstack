import type { CatalogFilters } from './catalog-filters.interface';

export interface FetchInstrumentsParams extends CatalogFilters {
  page: number;
  signal?: AbortSignal;
}

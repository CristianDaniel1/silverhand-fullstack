import type { CatalogFilterKey } from './catalog-filters.interface';

/** A filter in use, shown as a chip that removes it. */
export interface ActiveFilter {
  key: CatalogFilterKey;
  label: string;
}

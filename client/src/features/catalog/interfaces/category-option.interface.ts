import type { CatalogCategory } from './catalog-filters.interface';

export interface CategoryOption {
  /** Undefined means "every category". */
  value?: CatalogCategory;
  label: string;
}

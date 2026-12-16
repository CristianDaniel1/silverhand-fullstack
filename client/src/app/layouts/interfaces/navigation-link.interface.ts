import type { CatalogCategory } from '@/features/catalog';

/** Link of the main menu. Category links filter the catalog; the others go to a path. */
export interface NavigationLink {
  label: string;
  category?: CatalogCategory;
  to?: string;
}

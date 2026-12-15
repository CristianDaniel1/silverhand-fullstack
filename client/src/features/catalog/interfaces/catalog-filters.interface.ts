/** Category as written in the store's URLs (?categoria=violao). */
export type CatalogCategory = 'guitarra' | 'contrabaixo' | 'violao';

/** Catalog filters, kept in the URL so they can be shared and survive navigation. */
export interface CatalogFilters {
  category?: CatalogCategory;
  stringNum?: number;
  search?: string;
}

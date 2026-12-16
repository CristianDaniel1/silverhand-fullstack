/** Category as written in the store's URLs (?categoria=violao). */
export type CatalogCategory = 'guitarra' | 'contrabaixo' | 'violao';

/** Orders accepted by the API. */
export type CatalogSort = 'newest' | 'price_asc' | 'price_desc' | 'name';

/** Catalog filters, kept in the URL so they can be shared and survive navigation. */
export interface CatalogFilters {
  category?: CatalogCategory;
  stringNum?: number;
  brand?: string;
  /** In reais. */
  minPrice?: number;
  /** In reais. */
  maxPrice?: number;
  search?: string;
  sort?: CatalogSort;
  /** Only Johnny's picks (home page showcase). */
  featured?: boolean;
}

/** Filters that show up as removable chips. */
export type CatalogFilterKey = Exclude<keyof CatalogFilters, 'sort' | 'featured'>;

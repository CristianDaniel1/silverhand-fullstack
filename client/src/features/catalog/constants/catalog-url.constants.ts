import { ROUTES } from '@/shared/constants/routes.constants';

/** Query string names of the catalog filters, in Portuguese like the rest of the store's URLs. */
export const CATALOG_SEARCH_PARAMS = {
  category: 'categoria',
  stringNum: 'cordas',
  brand: 'marca',
  minPrice: 'precoMin',
  maxPrice: 'precoMax',
  search: 'q',
  sort: 'ordem',
} as const;

/** Path of the catalog page. */
export const CATALOG_PATH = ROUTES.catalog;

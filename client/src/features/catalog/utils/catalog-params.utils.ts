import { CATALOG_SEARCH_PARAMS } from '../constants/catalog-url.constants';
import { CATALOG_CATEGORIES, SORT_OPTIONS } from '../data/catalog-filters.data';
import type {
  CatalogCategory,
  CatalogFilters,
  CatalogSort,
} from '../interfaces/catalog-filters.interface';

const isCatalogCategory = (value: string | null): value is CatalogCategory =>
  CATALOG_CATEGORIES.some((category) => category === value);

/** Narrows untrusted text (a URL param, a select value) to a sort order. */
export const isCatalogSort = (value: string | null): value is CatalogSort =>
  SORT_OPTIONS.some((sortOption) => sortOption.value === value);

const readPositiveInteger = (value: string | null): number | undefined => {
  const number = Number(value);
  return value && Number.isInteger(number) && number > 0 ? number : undefined;
};

/** Reads the catalog filters from a query string, ignoring invalid values. */
export const readCatalogFilters = (searchParams: URLSearchParams): CatalogFilters => {
  const categoryParam = searchParams.get(CATALOG_SEARCH_PARAMS.category);
  const sortParam = searchParams.get(CATALOG_SEARCH_PARAMS.sort);

  return {
    category: isCatalogCategory(categoryParam) ? categoryParam : undefined,
    stringNum: readPositiveInteger(searchParams.get(CATALOG_SEARCH_PARAMS.stringNum)),
    brand: searchParams.get(CATALOG_SEARCH_PARAMS.brand) || undefined,
    minPrice: readPositiveInteger(searchParams.get(CATALOG_SEARCH_PARAMS.minPrice)),
    maxPrice: readPositiveInteger(searchParams.get(CATALOG_SEARCH_PARAMS.maxPrice)),
    search: searchParams.get(CATALOG_SEARCH_PARAMS.search) || undefined,
    sort: isCatalogSort(sortParam) ? sortParam : undefined,
  };
};

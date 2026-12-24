import { useSearchParams } from 'react-router';
import { CATALOG_SEARCH_PARAMS } from '../constants/catalog-url.constants';
import type {
  CatalogCategory,
  CatalogFilterKey,
  CatalogFilters,
  CatalogSort,
} from '../interfaces/catalog-filters.interface';
import { CATALOG_CATEGORIES, SORT_OPTIONS } from '../data/catalog-filters.data';

const isCatalogCategory = (value: string | null): value is CatalogCategory =>
  CATALOG_CATEGORIES.some((category) => category === value);

const isCatalogSort = (value: string | null): value is CatalogSort =>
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

/**
 * Catalog filters stored in the URL
 * (?categoria=&cordas=&marca=&precoMin=&precoMax=&q=&ordem=), with setters that update it.
 */
export const useCatalogParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = readCatalogFilters(searchParams);

  /** Sets or removes (when empty) several params at once, keeping the others. */
  const updateParams = (
    changes: Partial<Record<keyof CatalogFilters, string | number | undefined>>,
    shouldReplace = false,
  ) => {
    setSearchParams(
      (currentParams) => {
        const nextParams = new URLSearchParams(currentParams);
        for (const [filterKey, value] of Object.entries(changes)) {
          const paramName = CATALOG_SEARCH_PARAMS[filterKey as keyof typeof CATALOG_SEARCH_PARAMS];
          if (value === undefined || value === '') nextParams.delete(paramName);
          else nextParams.set(paramName, String(value));
        }
        return nextParams;
      },
      { replace: shouldReplace, preventScrollReset: true },
    );
  };

  return {
    filters,
    setCategory: (category?: CatalogCategory) => updateParams({ category }),
    setStringNum: (stringNum?: number) => updateParams({ stringNum }),
    setBrand: (brand?: string) => updateParams({ brand }),
    setPriceRange: (minPrice?: number, maxPrice?: number) => updateParams({ minPrice, maxPrice }),
    setSort: (sort?: CatalogSort) => updateParams({ sort }),
    // Typing updates the search often: replace the entry instead of filling the history.
    setSearch: (search?: string) => updateParams({ search }, true),
    removeFilter: (filterKey: CatalogFilterKey) => updateParams({ [filterKey]: undefined }),
    /** Removes every filter but keeps the search and the sort. */
    clearFilters: () =>
      updateParams({
        category: undefined,
        stringNum: undefined,
        brand: undefined,
        minPrice: undefined,
        maxPrice: undefined,
      }),
    /** Removes every filter and the search in one URL update, keeping only the sort. */
    clearFiltersAndSearch: () =>
      updateParams({
        category: undefined,
        stringNum: undefined,
        brand: undefined,
        minPrice: undefined,
        maxPrice: undefined,
        search: undefined,
      }),
  };
};

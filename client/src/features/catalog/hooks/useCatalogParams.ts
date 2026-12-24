import { useSearchParams } from 'react-router';
import { CATALOG_SEARCH_PARAMS } from '../constants/catalog-url.constants';
import type {
  CatalogCategory,
  CatalogFilterKey,
  CatalogFilters,
  CatalogSort,
} from '../interfaces/catalog-filters.interface';
import { readCatalogFilters } from '../utils/catalog-params.utils';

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
      { preventScrollReset: true },
    );
  };

  return {
    filters,
    setCategory: (category?: CatalogCategory) => updateParams({ category }),
    setStringNum: (stringNum?: number) => updateParams({ stringNum }),
    setBrand: (brand?: string) => updateParams({ brand }),
    setPriceRange: (minPrice?: number, maxPrice?: number) => updateParams({ minPrice, maxPrice }),
    setSort: (sort?: CatalogSort) => updateParams({ sort }),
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

import { useSearchParams } from 'react-router';
import { CATALOG_SEARCH_PARAMS } from '../constants/catalog-url.constants';
import type { CatalogCategory, CatalogFilters } from '../interfaces/catalog-filters.interface';
import { CATALOG_CATEGORIES } from '../data/catalog-filters.data';

const isCatalogCategory = (value: string | null): value is CatalogCategory =>
  CATALOG_CATEGORIES.some((category) => category === value);

const readStringNum = (value: string | null): number | undefined => {
  const stringNum = Number(value);
  return Number.isInteger(stringNum) && stringNum > 0 ? stringNum : undefined;
};

/** Catalog filters stored in the URL (?categoria=&cordas=&q=), with setters that update it. */
export const useCatalogParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get(CATALOG_SEARCH_PARAMS.category);

  const filters: CatalogFilters = {
    category: isCatalogCategory(categoryParam) ? categoryParam : undefined,
    stringNum: readStringNum(searchParams.get(CATALOG_SEARCH_PARAMS.stringNum)),
    search: searchParams.get(CATALOG_SEARCH_PARAMS.search) || undefined,
  };

  /** Sets (or removes, when undefined) one param, keeping the others. */
  const updateParam = (name: string, value: string | undefined, shouldReplace = false) => {
    setSearchParams(
      (currentParams) => {
        const nextParams = new URLSearchParams(currentParams);
        if (value) nextParams.set(name, value);
        else nextParams.delete(name);
        return nextParams;
      },
      { replace: shouldReplace, preventScrollReset: true },
    );
  };

  return {
    filters,
    setCategory: (category?: CatalogCategory) => {
      updateParam(CATALOG_SEARCH_PARAMS.category, category);
    },
    setStringNum: (stringNum: number) => {
      updateParam(CATALOG_SEARCH_PARAMS.stringNum, String(stringNum));
    },
    // Typing updates the search often: replace the entry instead of filling the history.
    setSearch: (search?: string) => {
      updateParam(CATALOG_SEARCH_PARAMS.search, search, true);
    },
    clearFilters: () => {
      setSearchParams(
        (currentParams) => {
          const nextParams = new URLSearchParams(currentParams);
          nextParams.delete(CATALOG_SEARCH_PARAMS.category);
          nextParams.delete(CATALOG_SEARCH_PARAMS.stringNum);
          return nextParams;
        },
        { preventScrollReset: true },
      );
    },
  };
};

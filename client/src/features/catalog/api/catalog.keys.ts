import type { CatalogFilters } from '../interfaces/catalog-filters.interface';

/** Query keys of the catalog. Lists include every filter that changes the result. */
export const catalogKeys = {
  all: ['instruments'] as const,
  lists: () => [...catalogKeys.all, 'list'] as const,
  list: (filters: CatalogFilters) => [...catalogKeys.lists(), filters] as const,
  detail: (id: number) => [...catalogKeys.all, 'detail', id] as const,
};

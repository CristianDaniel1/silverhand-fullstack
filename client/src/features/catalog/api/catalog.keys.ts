import { INSTRUMENTS_QUERY_KEY } from '@/shared/constants/query.constants';
import type { CatalogFilters } from '../interfaces/catalog-filters.interface';

/** Query keys of the catalog. Lists include every filter that changes the result. */
export const catalogKeys = {
  all: INSTRUMENTS_QUERY_KEY,
  lists: () => [...catalogKeys.all, 'list'] as const,
  list: (filters: CatalogFilters) => [...catalogKeys.lists(), filters] as const,
  featured: () => [...catalogKeys.all, 'featured'] as const,
  relatedLists: () => [...catalogKeys.all, 'related'] as const,
  related: (category: string) => [...catalogKeys.relatedLists(), category] as const,
  detail: (slug: string) => [...catalogKeys.all, 'detail', slug] as const,
  facets: () => [...catalogKeys.all, 'facets'] as const,
};

import { useQuery } from '@tanstack/react-query';
import { fetchCatalogFacets } from '../../api/catalog.api';
import { catalogKeys } from '../../api/catalog.keys';
import { FACETS_STALE_TIME_MS } from '../../constants/catalog.constants';

/** Brands and price range for the filter panel. */
export const useCatalogFacets = () =>
  useQuery({
    queryKey: catalogKeys.facets(),
    queryFn: ({ signal }) => fetchCatalogFacets(signal),
    staleTime: FACETS_STALE_TIME_MS,
  });

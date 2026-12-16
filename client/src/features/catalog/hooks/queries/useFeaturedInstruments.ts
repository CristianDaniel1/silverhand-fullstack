import { useQuery } from '@tanstack/react-query';
import { fetchInstruments } from '../../api/catalog.api';
import { catalogKeys } from '../../api/catalog.keys';
import {
  CATALOG_STALE_TIME_MS,
  FEATURED_INSTRUMENTS_COUNT,
} from '../../constants/catalog.constants';

/** Johnny's picks for the home page. */
export const useFeaturedInstruments = () =>
  useQuery({
    queryKey: catalogKeys.featured(),
    queryFn: async ({ signal }) => {
      const page = await fetchInstruments({
        page: 1,
        limit: FEATURED_INSTRUMENTS_COUNT,
        featured: true,
        signal,
      });
      return page.items;
    },
    staleTime: CATALOG_STALE_TIME_MS,
  });

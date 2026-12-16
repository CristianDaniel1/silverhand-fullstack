import { useQuery } from '@tanstack/react-query';
import type { Instrument } from '@/shared/interfaces/instrument.interface';
import { fetchInstruments } from '../../api/catalog.api';
import { catalogKeys } from '../../api/catalog.keys';
import {
  CATALOG_STALE_TIME_MS,
  RELATED_INSTRUMENTS_COUNT,
} from '../../constants/catalog.constants';
import { CATALOG_CATEGORY_BY_CODE } from '../../data/catalog-filters.data';

/** Other instruments of the same category (one extra is fetched to skip the current one). */
export const useRelatedInstruments = (instrument: Instrument) => {
  const category = CATALOG_CATEGORY_BY_CODE[instrument.category];

  return useQuery({
    queryKey: catalogKeys.related(category),
    queryFn: async ({ signal }) => {
      const page = await fetchInstruments({
        page: 1,
        limit: RELATED_INSTRUMENTS_COUNT + 1,
        category,
        signal,
      });
      return page.items;
    },
    select: (instruments) =>
      instruments
        .filter((related) => related.id !== instrument.id)
        .slice(0, RELATED_INSTRUMENTS_COUNT),
    staleTime: CATALOG_STALE_TIME_MS,
  });
};

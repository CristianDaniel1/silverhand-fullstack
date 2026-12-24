import type { InfiniteData, QueryClient } from '@tanstack/react-query';
import type { Instrument } from '@/shared/interfaces/instrument.interface';
import type { Page } from '@/shared/interfaces/page.interface';
import { catalogKeys } from '../api/catalog.keys';

/** Every list of instruments on the store's pages, with the key it is cached under. */
const cachedLists = (queryClient: QueryClient) => {
  const catalogPages = queryClient
    .getQueriesData<InfiniteData<Page<Instrument>>>({ queryKey: catalogKeys.lists() })
    .map(([queryKey, data]) => ({
      queryKey,
      instruments: data?.pages.flatMap((page) => page.items) ?? [],
    }));
  const showcases = [catalogKeys.featured(), catalogKeys.relatedLists()]
    .flatMap((queryKey) => queryClient.getQueriesData<Instrument[]>({ queryKey }))
    .map(([queryKey, instruments]) => ({ queryKey, instruments: instruments ?? [] }));

  return [...catalogPages, ...showcases];
};

/**
 * Makes sure the cache can show an instrument right away, reusing the one a list already
 * brought. It keeps the age of that list, so the page refreshes it when it is old.
 *
 * @returns Whether the instrument is in the cache.
 */
export const reuseListedInstrument = (queryClient: QueryClient, slug: string): boolean => {
  const detailKey = catalogKeys.detail(slug);
  if (queryClient.getQueryData(detailKey)) return true;

  for (const { queryKey, instruments } of cachedLists(queryClient)) {
    const instrument = instruments.find((listed) => listed.slug === slug);
    if (!instrument) continue;

    const list = queryClient.getQueryState(queryKey);
    const updatedAt = list?.isInvalidated ? 0 : list?.dataUpdatedAt;
    queryClient.setQueryData(detailKey, instrument, { updatedAt });
    return true;
  }
  return false;
};

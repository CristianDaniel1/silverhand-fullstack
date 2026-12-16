import { useInfiniteQuery } from '@tanstack/react-query';
import type { CatalogFilters } from '../../interfaces/catalog-filters.interface';
import { fetchInstruments } from '../../api/catalog.api';
import { catalogKeys } from '../../api/catalog.keys';
import { CATALOG_STALE_TIME_MS } from '../../constants/catalog.constants';

/** Catalog pages for "load more": every loaded page, flattened, and the overall total. */
export const useInstruments = (filters: CatalogFilters) => {
  const { data, fetchNextPage, hasNextPage, isPending, isFetchingNextPage, isError, refetch } =
    useInfiniteQuery({
      queryKey: catalogKeys.list(filters),
      queryFn: ({ pageParam, signal }) => fetchInstruments({ ...filters, page: pageParam, signal }),
      initialPageParam: 1,
      staleTime: CATALOG_STALE_TIME_MS,
      getNextPageParam: (lastPage) => (lastPage.hasNextPage ? lastPage.page + 1 : undefined),
    });

  return {
    instruments: data?.pages.flatMap((page) => page.items) ?? [],
    total: data?.pages[0]?.total,
    fetchNextPage,
    hasNextPage,
    isPending,
    isFetchingNextPage,
    isError,
    refetch,
  };
};

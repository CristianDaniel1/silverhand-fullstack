import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchInstrumentReviews } from '../../api/reviews.api';
import { reviewKeys } from '../../api/reviews.keys';
import { REVIEWS_STALE_TIME_MS } from '../../constants/reviews.constants';

/** Reviews of an instrument, loaded a page at a time ("Ver mais avaliações"). */
export const useInstrumentReviews = (instrumentId: number) =>
  useInfiniteQuery({
    queryKey: reviewKeys.list(instrumentId),
    queryFn: ({ pageParam, signal }) =>
      fetchInstrumentReviews({ instrumentId, page: pageParam, signal }),
    initialPageParam: 1,
    getNextPageParam: ({ reviews }) => (reviews.hasNextPage ? reviews.page + 1 : undefined),
    staleTime: REVIEWS_STALE_TIME_MS,
  });

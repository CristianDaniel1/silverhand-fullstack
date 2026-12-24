import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchAuthoredReviews } from '../../api/reviews.api';
import { reviewKeys } from '../../api/reviews.keys';
import { REVIEWS_STALE_TIME_MS } from '../../constants/reviews.constants';

/** Reviews the signed-in user wrote, loaded a page at a time. */
export const useAuthoredReviews = () =>
  useInfiniteQuery({
    queryKey: reviewKeys.authored(),
    queryFn: ({ pageParam, signal }) => fetchAuthoredReviews(pageParam, signal),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => (lastPage.hasNextPage ? lastPage.page + 1 : undefined),
    staleTime: REVIEWS_STALE_TIME_MS,
  });

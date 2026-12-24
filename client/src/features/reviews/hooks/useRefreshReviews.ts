import { useQueryClient } from '@tanstack/react-query';
import { INSTRUMENTS_QUERY_KEY } from '@/shared/constants/query.constants';
import { reviewKeys } from '../api/reviews.keys';

/**
 * After a review changes: refetch the instrument's reviews, the user's list in the profile
 * and the instrument's rating in the catalog.
 */
export const useRefreshReviews = () => {
  const queryClient = useQueryClient();

  return (instrumentId: number) =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: reviewKeys.instrument(instrumentId) }),
      queryClient.invalidateQueries({ queryKey: reviewKeys.authored() }),
      queryClient.invalidateQueries({ queryKey: INSTRUMENTS_QUERY_KEY }),
    ]);
};

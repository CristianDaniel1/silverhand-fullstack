import { useQuery } from '@tanstack/react-query';
import { fetchMyReview } from '../../api/reviews.api';
import { reviewKeys } from '../../api/reviews.keys';
import { REVIEWS_STALE_TIME_MS } from '../../constants/reviews.constants';

/**
 * The signed-in user's review of an instrument and whether they may write one.
 *
 * @param instrumentId - Instrument of the product page.
 * @param isEnabled - False for visitors, who have no review to fetch.
 */
export const useMyReview = (instrumentId: number, isEnabled: boolean) =>
  useQuery({
    queryKey: reviewKeys.mine(instrumentId),
    queryFn: ({ signal }) => fetchMyReview(instrumentId, signal),
    staleTime: REVIEWS_STALE_TIME_MS,
    enabled: isEnabled,
  });

import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { saveReview } from '../../api/reviews.api';
import { useRefreshReviews } from '../useRefreshReviews';

export const useSaveReview = () => {
  const refreshReviews = useRefreshReviews();

  return useMutation({
    mutationFn: saveReview,
    onSuccess: async (_review, { instrumentId }) => {
      toast.success('Avaliação publicada. Valeu por contar como foi!');
      await refreshReviews(instrumentId);
    },
  });
};

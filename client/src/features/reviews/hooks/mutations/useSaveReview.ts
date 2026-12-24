import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { saveReview } from '../../api/reviews.api';
import { useRefreshReviews } from '../useRefreshReviews';

/**
 * Publishes the user's review or saves changes to it.
 *
 * @param isEditing - Whether the review already exists, for the success message.
 */
export const useSaveReview = (isEditing: boolean) => {
  const refreshReviews = useRefreshReviews();

  return useMutation({
    mutationFn: saveReview,
    onSuccess: async (_review, { instrumentId }) => {
      toast.success(
        isEditing ? 'Avaliação atualizada' : 'Avaliação publicada. Valeu por contar como foi!',
      );
      await refreshReviews(instrumentId);
    },
  });
};

import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { deleteReview } from '../../api/reviews.api';
import { useRefreshReviews } from '../useRefreshReviews';

export const useDeleteReview = () => {
  const refreshReviews = useRefreshReviews();

  return useMutation({
    mutationFn: deleteReview,
    onSuccess: async (_result, instrumentId) => {
      toast.success('Avaliação excluída');
      await refreshReviews(instrumentId);
    },
    onError: (error) => {
      toast.error(error.message || 'Não foi possível excluir a avaliação');
    },
  });
};

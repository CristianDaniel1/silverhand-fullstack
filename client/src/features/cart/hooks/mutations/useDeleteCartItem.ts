import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { deleteCartItem } from '../../api/cart.api';
import { cartKeys } from '../../api/cart.keys';

export const useDeleteCartItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCartItem,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: cartKeys.all });
    },
    onError: () => {
      toast.error('Erro ao deletar o item do carrinho');
    },
  });
};

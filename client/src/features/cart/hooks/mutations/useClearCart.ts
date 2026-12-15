import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { clearCart } from '../../api/cart.api';
import { cartKeys } from '../../api/cart.keys';

export const useClearCart = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: clearCart,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: cartKeys.all });
      toast.success('Carrinho deletado!');
    },
    onError: () => {
      toast.error('Erro ao deletar o carrinho');
    },
  });
};

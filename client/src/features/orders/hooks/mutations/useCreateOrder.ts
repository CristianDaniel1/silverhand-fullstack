import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { createOrder } from '../../api/orders.api';
import { orderKeys } from '../../api/orders.keys';

interface UseCreateOrderOptions {
  /** Runs once the order exists, such as refreshing the (now empty) cart. */
  onOrderPlaced?: () => Promise<void> | void;
}

export const useCreateOrder = ({ onOrderPlaced }: UseCreateOrderOptions = {}) => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: createOrder,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: orderKeys.all });
      await onOrderPlaced?.();
      await navigate('/');
      toast.success('Pedido realizado! O pagamento via Pix aparece em Meus Pedidos.');
    },
    onError: (error) => {
      toast.error(error.message || 'Não foi possível finalizar o pedido');
    },
  });
};

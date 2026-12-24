import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { INSTRUMENTS_QUERY_KEY } from '@/shared/constants/query.constants';
import { orderRoute } from '@/shared/constants/routes.constants';
import { createOrder } from '../../api/orders.api';
import { orderKeys } from '../../api/orders.keys';

interface UseCreateOrderOptions {
  /** Runs once the order exists, such as refreshing the (now empty) cart. */
  onOrderPlaced?: () => Promise<void> | void;
}

/** Places the order and opens its page, where the payment continues or is confirmed. */
export const useCreateOrder = ({ onOrderPlaced }: UseCreateOrderOptions = {}) => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: createOrder,
    onSuccess: async (order) => {
      queryClient.setQueryData(orderKeys.detail(order.id), order);
      await navigate(orderRoute(order.id), { replace: true });
      await onOrderPlaced?.();
      void queryClient.invalidateQueries({ queryKey: orderKeys.mine() });
      void queryClient.invalidateQueries({ queryKey: INSTRUMENTS_QUERY_KEY });

      if (order.payment?.status === 'DECLINED') {
        toast.error('Pedido criado, mas o cartão foi recusado. Tente outro cartão.');
        return;
      }
      toast.success('Pedido realizado!');
    },
    onError: (error) => {
      toast.error(error.message || 'Não foi possível finalizar o pedido');
    },
  });
};

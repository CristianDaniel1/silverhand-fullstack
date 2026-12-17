import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import type { Order } from '../../interfaces/order.interface';
import { orderKeys } from '../../api/orders.keys';

interface UseOrderUpdateOptions<Params> {
  mutationFn: (params: Params) => Promise<Order>;
  /** Toast after success; receives the updated order. */
  successMessage: (order: Order) => string | undefined;
  errorMessage: string;
}

/** Shared by the order actions: the updated order replaces the cached one. */
export const useOrderUpdate = <Params>({
  mutationFn,
  successMessage,
  errorMessage,
}: UseOrderUpdateOptions<Params>) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn,
    onSuccess: (order) => {
      queryClient.setQueryData(orderKeys.detail(order.id), order);
      void queryClient.invalidateQueries({ queryKey: orderKeys.mine() });
      void queryClient.invalidateQueries({ queryKey: orderKeys.store() });
      const message = successMessage(order);
      if (message) toast.success(message);
    },
    onError: (error) => {
      toast.error(error.message || errorMessage);
    },
  });
};

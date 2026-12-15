import type { CustomError } from '../../utils/CustomError';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { queryClient } from '../../libs/tanstackQuery';
import { toast } from 'sonner';
import { createOrder } from '../../services/orders/createOrder';
import { deleteCartCache } from '../../utils/cache/deleteCartCache';

export const useCreateOrder = () => {
  const navigate = useNavigate();

  const { mutate, isPending, isError, error, isSuccess } = useMutation({
    mutationFn: createOrder,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ['my-orders'],
        }),
        queryClient.invalidateQueries({
          queryKey: ['orders'],
        }),
        queryClient.invalidateQueries({
          queryKey: ['cart'],
          refetchType: 'none',
        }),
      ]);

      navigate('/');
      deleteCartCache();
      toast.success('Pedido realizado! O pagamento via Pix aparece em Meus Pedidos.');
    },
    onError: (error: CustomError) => {
      toast.error(error.message || 'Não foi possível finalizar o pedido');
    },
  });

  return { mutate, isPending, isError, error, isSuccess };
};

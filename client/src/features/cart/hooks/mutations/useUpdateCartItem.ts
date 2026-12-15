import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import type { Cart } from '../../interfaces/cart.interface';
import { upsertCartItem } from '../../utils/cart-cache.utils';
import { updateCartItem } from '../../api/cart.api';
import { cartKeys } from '../../api/cart.keys';

export const useUpdateCartItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCartItem,
    onSuccess: (updatedItem) => {
      queryClient.setQueryData<Cart>(cartKeys.detail(), (cart) =>
        upsertCartItem(cart, updatedItem),
      );
    },
    onError: (error) => {
      toast.error(error.message || 'Não foi possível atualizar o item');
    },
  });
};

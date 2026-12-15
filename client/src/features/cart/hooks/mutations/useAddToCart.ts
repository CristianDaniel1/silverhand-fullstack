import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { isApiError } from '@/shared/lib/api-error';
import type { Cart } from '../../interfaces/cart.interface';
import { upsertCartItem } from '../../utils/cart-cache.utils';
import { addToCart } from '../../api/cart.api';
import { cartKeys } from '../../api/cart.keys';

export const useAddToCart = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addToCart,
    onSuccess: async (addedItem) => {
      queryClient.setQueryData<Cart>(cartKeys.detail(), (cart) => upsertCartItem(cart, addedItem));
      await queryClient.invalidateQueries({ queryKey: cartKeys.all });
      toast.success('Instrumento adicionado!');
    },
    onError: (error) => {
      const isGuest = isApiError(error) && error.isUnauthorized;
      toast.error(isGuest ? 'É necessário fazer o login' : error.message);
    },
  });
};

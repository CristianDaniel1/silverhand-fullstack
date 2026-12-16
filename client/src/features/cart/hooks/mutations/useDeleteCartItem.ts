import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import type { Cart } from '../../interfaces/cart.interface';
import type { CartMutationContext } from '../../interfaces/cart-mutation-context.interface';
import { removeCartItem } from '../../utils/cart-cache.utils';
import { deleteCartItem } from '../../api/cart.api';
import { cartKeys } from '../../api/cart.keys';

/** Removes an item right away and puts it back if the API fails. */
export const useDeleteCartItem = () => {
  const queryClient = useQueryClient();

  return useMutation<void, Error, number, CartMutationContext>({
    mutationFn: deleteCartItem,
    onMutate: async (itemId) => {
      await queryClient.cancelQueries({ queryKey: cartKeys.detail() });
      const previousCart = queryClient.getQueryData<Cart>(cartKeys.detail());
      queryClient.setQueryData<Cart>(cartKeys.detail(), (cart) => removeCartItem(cart, itemId));
      return { previousCart };
    },
    onError: (_error, _itemId, context) => {
      queryClient.setQueryData(cartKeys.detail(), context?.previousCart);
      toast.error('Não foi possível remover o item');
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: cartKeys.all }),
  });
};

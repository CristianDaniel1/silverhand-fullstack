import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import type { Cart } from '../../interfaces/cart.interface';
import type { CartMutationContext } from '../../interfaces/cart-mutation-context.interface';
import type { UpdateCartItemParams } from '../../interfaces/update-cart-item-params.interface';
import { setCartItemQuantity, upsertCartItem } from '../../utils/cart-cache.utils';
import { updateCartItem } from '../../api/cart.api';
import { cartKeys } from '../../api/cart.keys';

/** Changes a quantity right away and rolls it back if the API refuses (such as no stock). */
export const useUpdateCartItem = () => {
  const queryClient = useQueryClient();

  return useMutation<
    Awaited<ReturnType<typeof updateCartItem>>,
    Error,
    UpdateCartItemParams,
    CartMutationContext
  >({
    mutationFn: updateCartItem,
    onMutate: async ({ id, quantity }) => {
      await queryClient.cancelQueries({ queryKey: cartKeys.detail() });
      const previousCart = queryClient.getQueryData<Cart>(cartKeys.detail());
      queryClient.setQueryData<Cart>(cartKeys.detail(), (cart) =>
        setCartItemQuantity(cart, id, quantity),
      );
      return { previousCart };
    },
    onSuccess: (updatedItem) => {
      queryClient.setQueryData<Cart>(cartKeys.detail(), (cart) =>
        upsertCartItem(cart, updatedItem),
      );
    },
    onError: (error, _params, context) => {
      queryClient.setQueryData(cartKeys.detail(), context?.previousCart);
      toast.error(error.message || 'Não foi possível atualizar o item');
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: cartKeys.all }),
  });
};

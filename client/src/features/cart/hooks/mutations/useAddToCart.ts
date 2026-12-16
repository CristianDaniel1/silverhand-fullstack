import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { isApiError } from '@/shared/lib/api-error';
import type { Cart } from '../../interfaces/cart.interface';
import { upsertCartItem } from '../../utils/cart-cache.utils';
import { addToCart } from '../../api/cart.api';
import { cartKeys } from '../../api/cart.keys';
import { useCartDrawerStore } from '../../store/cart-drawer.store';

export const useAddToCart = () => {
  const queryClient = useQueryClient();
  const openCart = useCartDrawerStore((state) => state.open);

  return useMutation({
    mutationFn: addToCart,
    onSuccess: async (addedItem) => {
      queryClient.setQueryData<Cart>(cartKeys.detail(), (cart) => upsertCartItem(cart, addedItem));
      toast.success(`${addedItem.instrument.name} no carrinho`, {
        action: { label: 'Ver carrinho', onClick: openCart },
      });
      await queryClient.invalidateQueries({ queryKey: cartKeys.all });
    },
    onError: (error) => {
      const isGuest = isApiError(error) && error.isUnauthorized;
      toast.error(isGuest ? 'Entre na sua conta para usar o carrinho' : error.message);
    },
  });
};

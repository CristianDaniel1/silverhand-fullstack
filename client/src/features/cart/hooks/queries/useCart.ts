import { useQuery } from '@tanstack/react-query';
import { fetchCart } from '../../api/cart.api';
import { cartKeys } from '../../api/cart.keys';
import { CART_STALE_TIME_MS } from '../../constants/cart.constants';

/**
 * The signed-in user's cart.
 *
 * @param isSignedIn - Visitors have no cart to fetch.
 */
export const useCart = (isSignedIn: boolean) =>
  useQuery({
    queryKey: cartKeys.detail(),
    queryFn: fetchCart,
    staleTime: CART_STALE_TIME_MS,
    enabled: isSignedIn,
  });

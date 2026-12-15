import { useQuery } from '@tanstack/react-query';
import { fetchAllOrders } from '../../api/orders.api';
import { orderKeys } from '../../api/orders.keys';
import { ORDERS_STALE_TIME_MS } from '../../constants/orders.constants';

/** Every order of the store (admin). */
export const useAllOrders = () =>
  useQuery({
    queryKey: orderKeys.store(),
    queryFn: fetchAllOrders,
    staleTime: ORDERS_STALE_TIME_MS,
  });

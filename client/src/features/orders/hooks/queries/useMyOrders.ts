import { useQuery } from '@tanstack/react-query';
import { fetchMyOrders } from '../../api/orders.api';
import { orderKeys } from '../../api/orders.keys';
import { ORDERS_STALE_TIME_MS } from '../../constants/orders.constants';

export const useMyOrders = () =>
  useQuery({
    queryKey: orderKeys.mine(),
    queryFn: fetchMyOrders,
    staleTime: ORDERS_STALE_TIME_MS,
  });

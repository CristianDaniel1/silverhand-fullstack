import { useQuery } from '@tanstack/react-query';
import { fetchOrder } from '../../api/orders.api';
import { orderKeys } from '../../api/orders.keys';

export const useOrder = (orderId: string) =>
  useQuery({
    queryKey: orderKeys.detail(orderId),
    queryFn: ({ signal }) => fetchOrder(orderId, signal),
  });

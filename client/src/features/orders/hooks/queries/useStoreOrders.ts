import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { fetchStoreOrders } from '../../api/orders.api';
import { orderKeys } from '../../api/orders.keys';
import { ORDERS_STALE_TIME_MS } from '../../constants/orders.constants';
import type { StoreOrdersFilters } from '../../interfaces/store-orders-filters.interface';

/** A page of the store's orders (admin); the previous page stays on screen while the next loads. */
export const useStoreOrders = (filters: StoreOrdersFilters) =>
  useQuery({
    queryKey: orderKeys.storeList(filters),
    queryFn: ({ signal }) => fetchStoreOrders(filters, signal),
    staleTime: ORDERS_STALE_TIME_MS,
    placeholderData: keepPreviousData,
  });

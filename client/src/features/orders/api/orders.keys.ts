import type { StoreOrdersFilters } from '../interfaces/store-orders-filters.interface';
import type { OrderQuoteParams } from '../interfaces/order-quote.interface';

/** Query keys of the orders. */
export const orderKeys = {
  all: ['orders'] as const,
  mine: () => [...orderKeys.all, 'mine'] as const,
  store: () => [...orderKeys.all, 'store'] as const,
  storeList: (filters: StoreOrdersFilters) => [...orderKeys.store(), filters] as const,
  detail: (id: string) => [...orderKeys.all, 'detail', id] as const,
  /** `cartSignature` changes with the cart, so the quote is refetched. */
  quote: (params: OrderQuoteParams, cartSignature: string) =>
    [...orderKeys.all, 'quote', params, cartSignature] as const,
};

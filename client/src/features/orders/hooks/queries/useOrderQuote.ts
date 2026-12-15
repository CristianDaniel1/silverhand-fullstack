import { useQuery } from '@tanstack/react-query';
import type { PaymentMethod } from '../../interfaces/order.interface';
import { fetchOrderQuote } from '../../api/orders.api';
import { orderKeys } from '../../api/orders.keys';

interface UseOrderQuoteParams {
  zipCode?: string;
  paymentMethod: PaymentMethod;
  /** Changes whenever the cart changes, so the quote is refetched. */
  cartSignature: string;
}

export const useOrderQuote = ({
  zipCode = '',
  paymentMethod,
  cartSignature,
}: UseOrderQuoteParams) =>
  useQuery({
    queryKey: orderKeys.quote({ zipCode, paymentMethod }, cartSignature),
    queryFn: ({ signal }) => fetchOrderQuote({ zipCode, paymentMethod }, signal),
    enabled: Boolean(zipCode),
  });

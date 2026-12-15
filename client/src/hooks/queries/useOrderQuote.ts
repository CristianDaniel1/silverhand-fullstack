import { useQuery } from '@tanstack/react-query';
import { fetchOrderQuote } from '../../services/orders/orderQuoteFetch';
import type { PaymentMethod } from '../../types';

interface UseOrderQuoteParams {
  zipCode: string | undefined;
  paymentMethod: PaymentMethod;
  /** Changes whenever the cart changes, so the quote is refetched. */
  cartSignature: string;
}

export const useOrderQuote = ({ zipCode, paymentMethod, cartSignature }: UseOrderQuoteParams) =>
  useQuery({
    queryKey: ['order-quote', { zipCode, paymentMethod, cartSignature }],
    queryFn: ({ signal }) => fetchOrderQuote({ zipCode: zipCode ?? '', paymentMethod, signal }),
    enabled: Boolean(zipCode),
  });

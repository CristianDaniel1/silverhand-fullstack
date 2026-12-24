import { useQuery } from '@tanstack/react-query';
import { ZIP_CODE_LENGTH } from '@/shared/constants/via-cep.constants';
import { onlyDigits } from '@/shared/utils/mask.utils';
import type { PaymentMethod } from '../../interfaces/order.interface';
import { fetchOrderQuote } from '../../api/orders.api';
import { orderKeys } from '../../api/orders.keys';

interface UseOrderQuoteParams {
  zipCode: string;
  paymentMethod: PaymentMethod;
  /** Changes whenever the cart changes, so the quote is refetched. */
  cartSignature: string;
}

/** The cart priced by the API for a destination and payment method. */
export const useOrderQuote = ({ zipCode, paymentMethod, cartSignature }: UseOrderQuoteParams) => {
  const zipCodeDigits = onlyDigits(zipCode);

  return useQuery({
    queryKey: orderKeys.quote({ zipCode: zipCodeDigits, paymentMethod }, cartSignature),
    queryFn: ({ signal }) => fetchOrderQuote({ zipCode: zipCodeDigits, paymentMethod }, signal),
    enabled: zipCodeDigits.length === ZIP_CODE_LENGTH && Boolean(cartSignature),
    placeholderData: (previousQuote) => previousQuote,
  });
};

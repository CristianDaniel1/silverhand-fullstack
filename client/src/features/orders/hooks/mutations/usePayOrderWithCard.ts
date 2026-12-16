import { payOrderWithCard } from '../../api/orders.api';
import { useOrderUpdate } from './useOrderUpdate';

/** Retries the payment of a pending order with another card. */
export const usePayOrderWithCard = () =>
  useOrderUpdate({
    mutationFn: payOrderWithCard,
    successMessage: (order) =>
      order.payment?.status === 'APPROVED' ? 'Pagamento aprovado!' : undefined,
    errorMessage: 'Não foi possível pagar com este cartão',
  });

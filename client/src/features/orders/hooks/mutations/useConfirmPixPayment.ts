import { confirmPixPayment } from '../../api/orders.api';
import { useOrderUpdate } from './useOrderUpdate';

export const useConfirmPixPayment = () =>
  useOrderUpdate({
    mutationFn: confirmPixPayment,
    successMessage: () => 'Pix recebido! Pedido pago.',
    errorMessage: 'Não foi possível confirmar o Pix',
  });

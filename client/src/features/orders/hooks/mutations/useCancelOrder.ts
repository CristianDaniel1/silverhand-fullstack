import { cancelOrder } from '../../api/orders.api';
import { useOrderUpdate } from './useOrderUpdate';

export const useCancelOrder = () =>
  useOrderUpdate({
    mutationFn: cancelOrder,
    successMessage: () => 'Pedido cancelado',
    errorMessage: 'Não foi possível cancelar o pedido',
  });

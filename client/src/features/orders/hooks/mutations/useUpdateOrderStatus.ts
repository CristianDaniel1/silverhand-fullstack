import { updateOrderStatus } from '../../api/orders.api';
import { ORDER_STATUS_LABELS } from '../../data/order-status.data';
import { useOrderUpdate } from './useOrderUpdate';

export const useUpdateOrderStatus = () =>
  useOrderUpdate({
    mutationFn: updateOrderStatus,
    successMessage: (order) => `Pedido atualizado: ${ORDER_STATUS_LABELS[order.status]}`,
    errorMessage: 'Não foi possível mudar o status do pedido',
  });

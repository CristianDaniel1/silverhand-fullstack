import type { OrderStatusAction } from '../interfaces/order-status-action.interface';
import type { OrderStatus } from '../interfaces/order.interface';

/** How the admin moves an order to each status. Cancel and refund ask first: they undo a sale. */
export const ORDER_STATUS_ACTIONS: Record<OrderStatus, OrderStatusAction> = {
  PENDING_PAYMENT: { label: 'Voltar a aguardar pagamento' },
  PAID: { label: 'Marcar como pago' },
  SHIPPED: { label: 'Marcar como enviado' },
  DELIVERED: { label: 'Marcar como entregue' },
  CANCELED: {
    label: 'Cancelar pedido',
    confirmation: 'Os instrumentos voltam para o estoque e o pagamento pendente é descartado.',
  },
  REFUNDED: {
    label: 'Estornar pagamento',
    confirmation: 'O valor é devolvido ao cliente e os instrumentos voltam para o estoque.',
  },
};

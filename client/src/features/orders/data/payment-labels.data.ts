import type { PaymentMethod, PaymentStatus } from '../interfaces/order.interface';

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  PIX: 'Pix',
  CARD: 'Cartão de crédito',
};

export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  PENDING: 'Aguardando',
  APPROVED: 'Aprovado',
  DECLINED: 'Recusado',
  REFUNDED: 'Estornado',
  CANCELED: 'Cancelado',
};

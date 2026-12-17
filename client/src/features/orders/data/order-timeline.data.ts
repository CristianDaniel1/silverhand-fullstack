import type { BadgeTone } from '@/shared/components/ui/interfaces/badge.interface';
import type { OrderStatus } from '../interfaces/order.interface';
import type { TimelineStep } from '../interfaces/timeline-step.interface';

/** The happy path of an order, in order. */
export const ORDER_TIMELINE: TimelineStep[] = [
  {
    status: 'PENDING_PAYMENT',
    label: 'Pedido feito',
    description: 'Aguardando o pagamento',
    tourStage: 'Passagem de som',
  },
  {
    status: 'PAID',
    label: 'Pago',
    description: 'Pagamento confirmado',
    tourStage: 'Ingressos vendidos',
  },
  {
    status: 'SHIPPED',
    label: 'Enviado',
    description: 'A caminho do seu endereço',
    tourStage: 'Na estrada',
  },
  { status: 'DELIVERED', label: 'Entregue', description: 'Hora de tocar', tourStage: 'No palco' },
];

/** Badge color of each status. */
export const ORDER_STATUS_TONES: Record<OrderStatus, BadgeTone> = {
  PENDING_PAYMENT: 'warning',
  PAID: 'success',
  SHIPPED: 'brand',
  DELIVERED: 'success',
  CANCELED: 'neutral',
  REFUNDED: 'neutral',
};

import { Badge } from '@/shared/components/ui/Badge';
import type { OrderStatus } from '../interfaces/order.interface';
import { ORDER_STATUS_LABELS } from '../data/order-status.data';
import { ORDER_STATUS_TONES } from '../data/order-timeline.data';

interface OrderStatusBadgeProps {
  status: OrderStatus;
}

export const OrderStatusBadge = ({ status }: OrderStatusBadgeProps) => (
  <Badge tone={ORDER_STATUS_TONES[status]}>{ORDER_STATUS_LABELS[status]}</Badge>
);

import { Link } from 'react-router';
import { orderRoute } from '@/shared/constants/routes.constants';
import { formatCurrency, formatDateLong } from '@/shared/utils/format.utils';
import type { Order } from '../interfaces/order.interface';
import { orderNumber } from '../utils/order-number.utils';
import { OrderStatusBadge } from './OrderStatusBadge';

interface OrderCardProps {
  order: Order;
}

/** An order of the customer's history, linking to its page. */
export const OrderCard = ({ order }: OrderCardProps) => {
  const itemCount = order.items.reduce((total, orderItem) => total + orderItem.quantity, 0);

  return (
    <li className="relative flex flex-wrap items-center justify-between gap-4 border border-line p-4 transition-colors hover:border-ink">
      <div>
        <p className="font-semibold text-ink">
          <Link
            to={orderRoute(order.id)}
            className="after:absolute after:inset-0 focus-visible:outline-none after:focus-visible:outline-3 after:focus-visible:outline-ember"
          >
            Pedido #{orderNumber(order.id)}
          </Link>
        </p>
        <p className="text-sm text-smoke">
          {formatDateLong(order.orderedAt)} · {itemCount} {itemCount === 1 ? 'item' : 'itens'}
        </p>
      </div>
      <div className="flex items-center gap-4">
        <OrderStatusBadge status={order.status} />
        <span className="font-semibold text-ink tabular-nums">{formatCurrency(order.total)}</span>
      </div>
    </li>
  );
};

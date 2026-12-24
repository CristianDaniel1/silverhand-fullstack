import { Link } from 'react-router';
import { CaretRightIcon } from '@/shared/components/icons/CaretRightIcon';
import { orderRoute } from '@/shared/constants/routes.constants';
import { formatCurrency, formatDateLong } from '@/shared/utils/format.utils';
import { PAYMENT_METHOD_LABELS } from '../data/payment-labels.data';
import type { Order } from '../interfaces/order.interface';
import { orderNumber } from '../utils/order-number.utils';
import { OrderStatusBadge } from './OrderStatusBadge';

/** Thumbnails shown per order before the "+N" counter. */
const MAX_THUMBNAILS = 3;

interface OrderCardProps {
  order: Order;
}

/** An order of the customer's history: its photos, what it holds, status and total. */
export const OrderCard = ({ order }: OrderCardProps) => {
  const itemCount = order.items.reduce((total, orderItem) => total + orderItem.quantity, 0);
  const shownItems = order.items.slice(0, MAX_THUMBNAILS);
  const hiddenItemCount = order.items.length - shownItems.length;
  const [firstItem] = order.items;
  const otherProductCount = order.items.length - 1;

  return (
    <li className="group relative flex flex-wrap items-center gap-4 rounded-sm border border-line bg-paper p-4 transition-colors hover:border-smoke md:flex-nowrap">
      <ul aria-hidden="true" className="flex shrink-0 -space-x-4">
        {shownItems.map((orderItem) => (
          <li
            key={orderItem.id}
            className="size-16 overflow-hidden rounded-sm border-2 border-paper bg-paper-muted shadow-sm"
          >
            {orderItem.instrumentImage && (
              <img
                src={orderItem.instrumentImage}
                alt=""
                width={64}
                height={64}
                loading="lazy"
                className="size-full object-cover"
              />
            )}
          </li>
        ))}
        {hiddenItemCount > 0 && (
          <li className="flex size-16 items-center justify-center rounded-sm border-2 border-paper bg-ink text-sm font-semibold text-bone">
            +{hiddenItemCount}
          </li>
        )}
      </ul>

      <div className="min-w-48 flex-1 md:min-w-0">
        <p className="font-semibold text-ink">
          <Link
            to={orderRoute(order.id)}
            className="after:absolute after:inset-0 focus-visible:outline-none after:focus-visible:outline-3 after:focus-visible:outline-ember"
          >
            Pedido #{orderNumber(order.id)}
          </Link>
        </p>
        {firstItem && (
          <p className="truncate text-sm text-ink">
            {firstItem.instrumentName}
            {otherProductCount > 0 && (
              <span className="text-smoke">
                {' '}
                e mais {otherProductCount} {otherProductCount === 1 ? 'produto' : 'produtos'}
              </span>
            )}
          </p>
        )}
        <p className="text-sm text-smoke">
          {formatDateLong(order.orderedAt)} · {itemCount} {itemCount === 1 ? 'item' : 'itens'}
          {order.payment && ` · ${PAYMENT_METHOD_LABELS[order.payment.method]}`}
        </p>
      </div>

      <div className="ml-auto flex items-center gap-4">
        <div className="flex flex-col items-end gap-1">
          <OrderStatusBadge status={order.status} />
          <span className="text-lg font-semibold text-gold tabular-nums">
            {formatCurrency(order.total)}
          </span>
        </div>
        <CaretRightIcon className="size-5 text-smoke transition-transform group-hover:translate-x-1" />
      </div>
    </li>
  );
};

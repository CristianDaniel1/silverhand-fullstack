import { useState } from 'react';
import { formatCurrency, formatDateTime } from '@/shared/utils/format.utils';
import { ORDER_STATUS_LABELS } from '../data/order-status.data';
import type { Order } from '../interfaces/order.interface';
import { OrderItemRow } from './OrderItemRow';

interface OrderCardProps {
  order: Order;
}

/** Order of the customer's history; the items show on click. */
export const OrderCard = ({ order }: OrderCardProps) => {
  const [isShowingItems, setIsShowingItems] = useState(false);

  return (
    <li className="custom-shadow">
      <button
        type="button"
        aria-expanded={isShowingItems}
        onClick={() => setIsShowingItems((wasShowing) => !wasShowing)}
        className="grid w-full grid-cols-1 items-center gap-4 padding-x py-4 text-left font-medium text-secundary/80 xs:grid-cols-2 sm:py-6"
      >
        <div className="grid h-full grid-cols-1 items-center">
          <div className="text-emerald-800">{formatDateTime(order.orderedAt)}</div>
          <div className="text-lg sm:text-xl">
            Total: <span>{formatCurrency(order.total)}</span>
          </div>
        </div>
        <div className="bg-white py-4 xs:justify-self-end">
          <div className="text-primary">Status</div>
          <div className="text-secundary/70">{ORDER_STATUS_LABELS[order.status]}</div>
        </div>
      </button>
      {isShowingItems && (
        <ul>
          {order.items.map((orderItem) => (
            <OrderItemRow key={orderItem.id} orderItem={orderItem} />
          ))}
        </ul>
      )}
    </li>
  );
};

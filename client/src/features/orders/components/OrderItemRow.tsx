import { formatCurrency } from '@/shared/utils/format.utils';
import type { OrderItem } from '../interfaces/order.interface';

interface OrderItemRowProps {
  orderItem: OrderItem;
}

/** A line of an order, with the name and price frozen at checkout. */
export const OrderItemRow = ({ orderItem }: OrderItemRowProps) => (
  <li className="grid grid-cols-[4rem_minmax(0,1fr)] items-center gap-x-4 gap-y-1 border-b border-line py-3 sm:grid-cols-[4rem_minmax(0,1fr)_auto]">
    <img
      src={orderItem.instrumentImage ?? undefined}
      alt=""
      width={64}
      height={64}
      className="size-16 border border-line bg-paper object-contain p-1"
    />
    <div>
      <p className="font-semibold text-ink">{orderItem.instrumentName}</p>
      <p className="text-sm text-smoke">
        {orderItem.quantity} × {formatCurrency(orderItem.unitPrice)}
      </p>
    </div>
    <p className="col-start-2 font-semibold text-ink tabular-nums sm:col-start-auto">
      {formatCurrency(orderItem.lineTotal)}
    </p>
  </li>
);

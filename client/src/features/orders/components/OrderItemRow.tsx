import { formatCurrency } from '@/shared/utils/format.utils';
import type { OrderItem } from '../interfaces/order.interface';

interface OrderItemRowProps {
  orderItem: OrderItem;
}

export const OrderItemRow = ({ orderItem }: OrderItemRowProps) => (
  <li className="grid grid-cols-2 border padding-x py-4">
    <div>{orderItem.instrumentName}</div>
    <div className="justify-self-end text-sm font-medium text-amber-700">
      {orderItem.quantity} x {formatCurrency(orderItem.unitPrice)}
    </div>
  </li>
);

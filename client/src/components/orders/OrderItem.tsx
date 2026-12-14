import type { OrderItem as OrderItemType } from '../../types';
import { currencyFormatter } from '../../utils/formatting';

export const OrderItem = (item: OrderItemType) => (
  <li className="grid grid-cols-2 border padding-x py-4">
    <div>{item.instrumentName}</div>
    <div className="justify-self-end text-sm font-medium text-amber-700">
      {item.quantity} x {currencyFormatter(item.priceAtOrder)}
    </div>
  </li>
);

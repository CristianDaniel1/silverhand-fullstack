import { useState } from 'react';
import { statusObj } from '../../data.ts';
import type { Order as OrderType } from '../../types';
import { OrderItem } from './OrderItem.tsx';
import { currencyFormatter, dateFormatter } from '../../utils/formatting.ts';

export const Order = (order: OrderType) => {
  const [isCheckingItems, setIsCheckingItems] = useState(false);

  function handleToggleCheckItem() {
    setIsCheckingItems((prevState) => !prevState);
  }

  return (
    <li className="custom-shadow">
      <button
        onClick={handleToggleCheckItem}
        className="grid w-full grid-cols-1 items-center gap-4 padding-x py-4 text-left font-medium text-secundary/80 xs:grid-cols-2 sm:py-6"
      >
        <div className="grid h-full grid-cols-1 items-center">
          <div className="text-emerald-800">{dateFormatter(order.orderedAt)}</div>
          <div className="text-lg sm:text-xl">
            Total: <span>{currencyFormatter(order.totalPrice)}</span>
          </div>
        </div>
        <div className="bg-white py-4 xs:justify-self-end">
          <div className="text-primary">Status</div>
          <div className="text-secundary/70">{statusObj[order.status]}</div>
        </div>
      </button>
      {isCheckingItems && (
        <ul>
          {order.items.map((item) => (
            <OrderItem key={item.id} {...item} />
          ))}
        </ul>
      )}
    </li>
  );
};

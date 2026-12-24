import { Link } from 'react-router';
import { adminOrderRoute } from '@/shared/constants/routes.constants';
import { formatCurrency, formatDateTimeLong } from '@/shared/utils/format.utils';
import type { Order } from '../../interfaces/order.interface';
import { orderNumber } from '../../utils/order-number.utils';
import { OrderStatusBadge } from '../OrderStatusBadge';

interface StoreOrdersTableProps {
  orders: Order[];
  caption: string;
}

/** Orders of the store, each linking to its admin page. */
export const StoreOrdersTable = ({ orders, caption }: StoreOrdersTableProps) => (
  <div className="relative overflow-x-auto">
    <table className="w-full min-w-xl border-collapse text-left text-sm">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr className="border-b border-line text-smoke">
          <th scope="col" className="py-3 pr-4 font-semibold">
            Pedido
          </th>
          <th scope="col" className="py-3 pr-4 font-semibold">
            Data
          </th>
          <th scope="col" className="py-3 pr-4 font-semibold">
            Cliente
          </th>
          <th scope="col" className="py-3 pr-4 font-semibold">
            Status
          </th>
          <th scope="col" className="py-3 text-right font-semibold">
            Total
          </th>
        </tr>
      </thead>
      <tbody>
        {orders.map((order) => (
          <tr key={order.id} className="border-b border-line">
            <th scope="row" className="py-3 pr-4 font-semibold">
              <Link
                to={adminOrderRoute(order.id)}
                className="text-ink underline decoration-line underline-offset-4 hover:text-ember-deep hover:decoration-ember-deep"
              >
                #{orderNumber(order.id)}
              </Link>
            </th>
            <td className="py-3 pr-4 text-smoke">{formatDateTimeLong(order.orderedAt)}</td>
            <td className="py-3 pr-4 text-smoke">{order.shipping.recipientName}</td>
            <td className="py-3 pr-4">
              <OrderStatusBadge status={order.status} />
            </td>
            <td className="py-3 text-right font-semibold tabular-nums">
              {formatCurrency(order.total)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

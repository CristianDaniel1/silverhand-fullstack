import { ErrorState } from '@/shared/components/ui/ErrorState';
import { Skeleton } from '@/shared/components/ui/Skeleton';
import { formatCurrency, formatDateTimeLong } from '@/shared/utils/format.utils';
import { useAllOrders } from '../hooks/queries/useAllOrders';
import { orderNumber } from '../utils/order-number.utils';
import { OrderStatusBadge } from './OrderStatusBadge';

/** Every order of the store, for the admin panel (the full panel arrives in stage 8). */
export const AdminOrderList = () => {
  const { data: orders, isPending, isError, refetch } = useAllOrders();

  if (isPending) return <Skeleton className="h-64" />;

  if (isError) {
    return (
      <ErrorState
        description="Não foi possível carregar os pedidos."
        onRetry={() => void refetch()}
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-xl border-collapse text-left text-sm">
        <caption className="sr-only">Pedidos da loja</caption>
        <thead>
          <tr className="border-b border-line text-smoke">
            <th scope="col" className="py-3 pr-4 font-semibold">
              Pedido
            </th>
            <th scope="col" className="py-3 pr-4 font-semibold">
              Data
            </th>
            <th scope="col" className="py-3 pr-4 font-semibold">
              Itens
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
              <th scope="row" className="py-3 pr-4 font-semibold text-ink">
                #{orderNumber(order.id)}
              </th>
              <td className="py-3 pr-4 text-smoke">{formatDateTimeLong(order.orderedAt)}</td>
              <td className="py-3 pr-4 text-smoke">
                {order.items
                  .map((orderItem) => `${orderItem.quantity}× ${orderItem.instrumentName}`)
                  .join(', ')}
              </td>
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
};

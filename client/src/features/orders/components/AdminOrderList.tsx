import { ErrorMessage } from '@/shared/components/legacy-ui/ErrorMessage';
import { formatCurrency, formatDateTimeLong } from '@/shared/utils/format.utils';
import { useAllOrders } from '../hooks/queries/useAllOrders';
import { ORDER_STATUS_LABELS } from '../data/order-status.data';

/** Every order of the store, for the admin panel. */
export const AdminOrderList = () => {
  const { data: orders, isPending, isError } = useAllOrders();

  if (isPending) {
    return (
      <div className="flex justify-center py-8">
        <span className="loader"></span>
      </div>
    );
  }

  if (isError) {
    return (
      <ErrorMessage title="Ops! Ocorreu um erro" message="Ocorreu um erro ao carregar os pedidos" />
    );
  }

  return (
    <>
      <h1 className="w-full bg-white padding-x py-8 text-center text-xl font-medium text-secundary/80">
        Pedidos em Andamento
      </h1>
      <ul className="grid grid-cols-2 gap-4 padding-x">
        {orders.map((order) => (
          <li key={order.id} className="custom-shadow rounded-md">
            <div className="grid text-sm text-secundary/80">
              <div className="grid grid-cols-2 border-b border-b-secundary/10 bg-slate-50 px-5 py-6">
                <div className="text-base font-medium text-emerald-700">
                  {formatDateTimeLong(order.orderedAt)}
                </div>
                <div className="flex flex-col items-end font-medium">
                  <div className="pb-3 text-sm text-primary">Status Atual</div>
                  <div className="text-base">{ORDER_STATUS_LABELS[order.status]}</div>
                </div>
              </div>
              <div className="flex items-center justify-between border-b border-b-secundary/10 px-5 py-3">
                <div>Itens ({order.items.length})</div>
                <div>
                  Valor total: <span className="font-medium">{formatCurrency(order.total)}</span>
                </div>
              </div>
              <div className="col-span-full grid gap-3 px-5 py-6">
                {order.items.map((orderItem) => (
                  <div
                    key={orderItem.id}
                    className="grid grid-cols-4 truncate rounded-md border py-2"
                  >
                    <div className="aspect-square h-20 w-full overflow-clip">
                      <img
                        src={orderItem.instrumentImage ?? undefined}
                        alt={orderItem.instrumentName}
                        className="w-full -translate-y-10 object-contain"
                      />
                    </div>
                    <div className="col-span-3 grid grid-cols-6 truncate overflow-hidden px-3 text-sm">
                      <div className="col-span-5 gap-2 truncate overflow-hidden pt-4">
                        {orderItem.instrumentName}
                        <div className="pt-2 text-amber-700">
                          {formatCurrency(orderItem.unitPrice)}
                        </div>
                      </div>
                      <div className="px-2 py-4 text-end font-medium">x {orderItem.quantity}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
};

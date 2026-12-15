import { ErrorMessage } from '@/shared/components/legacy-ui/ErrorMessage';
import { useMyOrders } from '../hooks/queries/useMyOrders';
import { OrderCard } from './OrderCard';

/** Order history of the signed-in customer. */
export const MyOrders = () => {
  const { data: orders, isPending, isError, error } = useMyOrders();

  return (
    <div>
      <h3 className="pb-6 font-merry text-xl">Histórico de Pedidos</h3>
      {isPending && (
        <div className="flex justify-center py-8">
          <span className="loader"></span>
        </div>
      )}
      {orders && orders.length > 0 && (
        <ul className="grid grid-cols-1 gap-5">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </ul>
      )}
      {orders && !orders.length && <p className="pt-2">Sem pedidos até o momento.</p>}
      {isError && <ErrorMessage title="Erro ao carregar pedidos" message={error.message} />}
    </div>
  );
};

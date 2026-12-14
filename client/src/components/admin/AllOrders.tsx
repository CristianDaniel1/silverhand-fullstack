import { useOrders } from '../../hooks/queries/useOrders';
import { currencyFormatter, dateStringComplete } from '../../utils/formatting';
import { ErrorMessage } from '../ui/ErrorMessage';

const AllOrders = () => {
  const { data, isPending, isError } = useOrders();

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
      <h1 className="padding-x w-full bg-white py-8 text-center text-xl font-medium text-secundary/80">
        Pedidos em Andamento
      </h1>
      <ul className="padding-x grid grid-cols-2 gap-4">
        {data &&
          data.map((order) => (
            <li key={order.id} className="custom-shadow rounded-md">
              <div className="grid text-sm text-secundary/80">
                <div className="grid grid-cols-2 border-b border-b-secundary/10 bg-slate-50 px-5 py-6">
                  <div className="text-base font-medium text-emerald-700">
                    {dateStringComplete(order.orderedAt)}
                  </div>
                  <div className="flex flex-col items-end font-medium">
                    <div className="pb-3 text-sm text-primary">Status Atual</div>
                    <div className="text-base">
                      {order.status === 'PENDING' && 'Em andamento'}
                      {order.status === 'COMPLETED' && 'Concluído'}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between border-b border-b-secundary/10 px-5 py-3">
                  <div>{order.items?.length && <div>Itens ({order.items?.length})</div>}</div>
                  <div>
                    Valor total:{' '}
                    <span className="font-medium">{currencyFormatter(order.totalPrice)}</span>
                  </div>
                </div>
                <div className="col-span-full grid gap-3 px-5 py-6">
                  {order.items?.map((item) => (
                    <div className="grid grid-cols-4 truncate rounded-md border py-2">
                      <div className="aspect-square h-20 w-full overflow-clip">
                        <img
                          src={item.instrumentImage}
                          alt={item.instrumentName}
                          className="w-full -translate-y-10 object-contain"
                        />
                      </div>
                      <div className="col-span-3 grid grid-cols-6 overflow-hidden truncate px-3 text-sm">
                        <div className="col-span-5 gap-2 overflow-hidden truncate pt-4">
                          {item.instrumentName}
                          <div className="pt-2 text-amber-700">
                            {currencyFormatter(item.priceAtOrder)}
                          </div>
                        </div>
                        <div className="px-2 py-4 text-end font-medium">x {item.quantity}</div>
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

export default AllOrders;

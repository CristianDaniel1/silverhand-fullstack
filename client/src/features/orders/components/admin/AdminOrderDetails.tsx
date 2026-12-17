import { formatDateTimeLong } from '@/shared/utils/format.utils';
import type { Order } from '../../interfaces/order.interface';
import { orderNumber } from '../../utils/order-number.utils';
import { OrderItemRow } from '../OrderItemRow';
import { OrderStatusBadge } from '../OrderStatusBadge';
import { OrderFacts } from '../order/OrderFacts';
import { OrderStatusTimeline } from '../order/OrderStatusTimeline';
import { OrderStatusActions } from './OrderStatusActions';

interface AdminOrderDetailsProps {
  order: Order;
}

/** An order as the admin works on it: where it stands, the next steps and what was bought. */
export const AdminOrderDetails = ({ order }: AdminOrderDetailsProps) => (
  <div className="flex flex-col gap-8">
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-ink">
          Pedido #{orderNumber(order.id)}
        </h1>
        <p className="text-smoke">Feito em {formatDateTimeLong(order.orderedAt)}</p>
      </div>
      <OrderStatusBadge status={order.status} />
    </header>

    <OrderStatusTimeline order={order} />

    <section aria-labelledby="order-actions-title" className="flex flex-col gap-3">
      <h2 id="order-actions-title" className="font-display text-xl font-bold text-ink">
        Próximo passo
      </h2>
      <OrderStatusActions order={order} />
    </section>

    <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
      <section aria-labelledby="order-items-title">
        <h2 id="order-items-title" className="mb-2 font-display text-xl font-bold text-ink">
          Itens
        </h2>
        <ul>
          {order.items.map((orderItem) => (
            <OrderItemRow key={orderItem.id} orderItem={orderItem} />
          ))}
        </ul>
      </section>
      <div className="flex flex-col gap-6">
        <OrderFacts order={order} />
      </div>
    </div>
  </div>
);

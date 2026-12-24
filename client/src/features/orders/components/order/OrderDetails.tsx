import { JohnnyQuote } from '@/shared/components/johnny/JohnnyQuote';
import { useJohnnyLine } from '@/shared/hooks/useJohnnyLine';
import { formatDateTimeLong } from '@/shared/utils/format.utils';
import type { Order } from '../../interfaces/order.interface';
import { orderNumber } from '../../utils/order-number.utils';
import { OrderItemRow } from '../OrderItemRow';
import { OrderStatusBadge } from '../OrderStatusBadge';
import { CancelOrderButton } from './CancelOrderButton';
import { CardRetryForm } from './CardRetryForm';
import { OrderFacts } from './OrderFacts';
import { OrderStatusTimeline } from './OrderStatusTimeline';
import { PixPaymentPanel } from './PixPaymentPanel';

interface OrderDetailsProps {
  order: Order;
}

/** Order page: status, what to do next (pay, retry, cancel), items, delivery and totals. */
export const OrderDetails = ({ order }: OrderDetailsProps) => {
  const { payment } = order;
  const isAwaitingPayment = order.status === 'PENDING_PAYMENT';
  const isPendingPix = isAwaitingPayment && payment?.method === 'PIX';
  const wasCardDeclined = isAwaitingPayment && payment?.status === 'DECLINED';
  const paidLine = useJohnnyLine('orderPlaced');
  const pendingLine = useJohnnyLine('paymentPending');
  const declinedLine = useJohnnyLine('paymentDeclined');
  const isPaid = Boolean(payment?.paidAt) && order.status !== 'CANCELED';

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold tracking-widest text-smoke uppercase">
            Pedido #{orderNumber(order.id)}
          </p>
          <h1 className="font-display text-display text-ink">
            {isPaid ? 'Pedido confirmado' : 'Seu pedido'}
          </h1>
          <p className="text-smoke">Feito em {formatDateTimeLong(order.orderedAt)}</p>
        </div>
        <OrderStatusBadge status={order.status} />
      </header>

      <OrderStatusTimeline order={order} />

      {isPaid && <JohnnyQuote line={paidLine} />}
      {isPendingPix && <JohnnyQuote line={pendingLine} />}
      {wasCardDeclined && <JohnnyQuote line={declinedLine} />}

      {isPendingPix && <PixPaymentPanel order={order} />}
      {wasCardDeclined && (
        <>
          <p role="alert" className="font-semibold text-danger">
            O cartão final {payment?.cardLast4} foi recusado.
          </p>
          <CardRetryForm order={order} />
        </>
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <section aria-labelledby="order-items-title">
          <h2 id="order-items-title" className="mb-2 font-display text-xl text-ink">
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
          {isAwaitingPayment && <CancelOrderButton orderId={order.id} />}
        </div>
      </div>
    </div>
  );
};

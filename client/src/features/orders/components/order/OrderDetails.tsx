import { JohnnyQuote } from '@/shared/components/johnny/JohnnyQuote';
import { useJohnnyLine } from '@/shared/hooks/useJohnnyLine';
import { formatCurrency, formatDateTimeLong } from '@/shared/utils/format.utils';
import { maskZipCode } from '@/shared/utils/mask.utils';
import type { Order } from '../../interfaces/order.interface';
import { PAYMENT_METHOD_LABELS, PAYMENT_STATUS_LABELS } from '../../data/payment-labels.data';
import { orderNumber } from '../../utils/order-number.utils';
import { OrderItemRow } from '../OrderItemRow';
import { OrderStatusBadge } from '../OrderStatusBadge';
import { CancelOrderButton } from './CancelOrderButton';
import { CardRetryForm } from './CardRetryForm';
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
          <section aria-labelledby="order-shipping-title" className="border border-line p-4">
            <h2 id="order-shipping-title" className="font-semibold text-ink">
              Entrega
            </h2>
            <p className="text-smoke">{order.shipping.recipientName}</p>
            <p className="text-smoke">
              {order.shipping.address} · CEP {maskZipCode(order.shipping.zipCode)}
            </p>
          </section>
          {payment && (
            <section aria-labelledby="order-payment-title" className="border border-line p-4">
              <h2 id="order-payment-title" className="font-semibold text-ink">
                Pagamento
              </h2>
              <p className="text-smoke">
                {PAYMENT_METHOD_LABELS[payment.method]}
                {payment.cardLast4 && ` final ${payment.cardLast4}`}
                {payment.installments > 1 && `, ${payment.installments}x`}
              </p>
              <p className="text-smoke">{PAYMENT_STATUS_LABELS[payment.status]}</p>
            </section>
          )}
          <dl className="flex flex-col gap-2 border border-line p-4">
            <div className="flex justify-between">
              <dt className="text-smoke">Produtos</dt>
              <dd className="tabular-nums">{formatCurrency(order.subtotal)}</dd>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-success">
                <dt>Desconto</dt>
                <dd className="tabular-nums">− {formatCurrency(order.discount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-smoke">Frete</dt>
              <dd className="tabular-nums">
                {order.shippingCost ? formatCurrency(order.shippingCost) : 'Grátis'}
              </dd>
            </div>
            <div className="flex justify-between border-t border-line pt-2 font-semibold">
              <dt>Total</dt>
              <dd className="tabular-nums">{formatCurrency(order.total)}</dd>
            </div>
          </dl>
          {isAwaitingPayment && <CancelOrderButton orderId={order.id} />}
        </div>
      </div>
    </div>
  );
};

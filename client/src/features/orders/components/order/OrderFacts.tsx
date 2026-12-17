import { formatCurrency } from '@/shared/utils/format.utils';
import { maskZipCode } from '@/shared/utils/mask.utils';
import type { Order } from '../../interfaces/order.interface';
import { PAYMENT_METHOD_LABELS, PAYMENT_STATUS_LABELS } from '../../data/payment-labels.data';

interface OrderFactsProps {
  order: Order;
}

/** Delivery, payment and totals of an order: the side column of the customer and admin pages. */
export const OrderFacts = ({ order }: OrderFactsProps) => {
  const { payment } = order;

  return (
    <>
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
    </>
  );
};

import type { ReactNode } from 'react';
import { Button } from '@/shared/components/ui/Button';
import { maskZipCode, onlyDigits } from '@/shared/utils/mask.utils';
import type { CheckoutPayment } from '../../interfaces/checkout.interface';
import type { OrderShipping } from '../../interfaces/order.interface';
import { PAYMENT_METHOD_LABELS } from '../../data/payment-labels.data';

interface ReviewStepProps {
  shipping: OrderShipping;
  payment: CheckoutPayment;
  /** Cart items, composed by the page (they come from the cart feature). */
  items: ReactNode;
  isPlacingOrder: boolean;
  onEditStep: (step: 'entrega' | 'pagamento') => void;
  onConfirm: () => void;
}

/** Last step: everything at a glance before placing the order. */
export const ReviewStep = ({
  shipping,
  payment,
  items,
  isPlacingOrder,
  onEditStep,
  onConfirm,
}: ReviewStepProps) => {
  const cardEnding = onlyDigits(payment.card?.number ?? '').slice(-4);
  const paymentDescription =
    payment.method === 'CARD'
      ? `${PAYMENT_METHOD_LABELS.CARD} final ${cardEnding}, ${payment.installments}x`
      : PAYMENT_METHOD_LABELS.PIX;

  return (
    <div className="flex flex-col gap-6">
      <h2 className="font-display text-2xl text-ink">Confere tudo?</h2>
      <section
        aria-labelledby="review-shipping"
        className="flex justify-between gap-4 border border-line p-4"
      >
        <div className="min-w-0">
          <h3 id="review-shipping" className="font-semibold text-ink">
            Entrega
          </h3>
          <p className="text-smoke">{shipping.recipientName}</p>
          <p className="text-smoke">
            {shipping.address} · CEP {maskZipCode(shipping.zipCode)}
          </p>
        </div>
        <Button variant="ghost" size="sm" onClick={() => onEditStep('entrega')}>
          Alterar<span className="sr-only"> entrega</span>
        </Button>
      </section>
      <section
        aria-labelledby="review-payment"
        className="flex justify-between gap-4 border border-line p-4"
      >
        <div className="min-w-0">
          <h3 id="review-payment" className="font-semibold text-ink">
            Pagamento
          </h3>
          <p className="text-smoke">{paymentDescription}</p>
        </div>
        <Button variant="ghost" size="sm" onClick={() => onEditStep('pagamento')}>
          Alterar<span className="sr-only"> pagamento</span>
        </Button>
      </section>
      <section aria-labelledby="review-items">
        <h3 id="review-items" className="font-semibold text-ink">
          Itens
        </h3>
        {items}
      </section>
      <Button size="lg" isLoading={isPlacingOrder} onClick={onConfirm} className="self-end">
        Confirmar pedido
      </Button>
    </div>
  );
};

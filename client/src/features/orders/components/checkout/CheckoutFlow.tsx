import { useState, type ReactNode } from 'react';
import type { User } from '@/shared/interfaces/user.interface';
import { useCreateOrder } from '../../hooks/mutations/useCreateOrder';
import { useOrderQuote } from '../../hooks/queries/useOrderQuote';
import { useCheckoutStep } from '../../hooks/useCheckoutStep';
import type { CheckoutPayment } from '../../interfaces/checkout.interface';
import type { OrderShipping, PaymentMethod } from '../../interfaces/order.interface';
import { CheckoutStepper } from './CheckoutStepper';
import { OrderSummary } from './OrderSummary';
import { PaymentStep } from './PaymentStep';
import { ReviewStep } from './ReviewStep';
import { ShippingStep } from './ShippingStep';

interface CheckoutFlowProps {
  user: User;
  /** Changes with the cart content, so the quote is refetched. */
  cartSignature: string;
  /** Read-only cart lines (from the cart feature). */
  items: ReactNode;
  /** Runs once the order exists, such as refreshing the emptied cart. */
  onOrderPlaced: () => Promise<void> | void;
}

/** Delivery → payment → review, with the API's quote always beside it. */
export const CheckoutFlow = ({ user, cartSignature, items, onOrderPlaced }: CheckoutFlowProps) => {
  const { currentStep, goToStep } = useCheckoutStep();
  const [shipping, setShipping] = useState<OrderShipping>({
    recipientName: user.name,
    zipCode: user.zipCode,
    address: user.address,
  });
  const [quoteZipCode, setQuoteZipCode] = useState(user.zipCode);
  const [payment, setPayment] = useState<CheckoutPayment>();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('PIX');
  const { data: quote, isFetching: isQuoting } = useOrderQuote({
    zipCode: quoteZipCode,
    paymentMethod,
    cartSignature,
  });
  const { mutate: createOrder, isPending: isPlacingOrder } = useCreateOrder({ onOrderPlaced });

  // Reloading the review step loses the card (it is never stored): ask for the payment again.
  const step = currentStep === 'revisao' && !payment ? 'pagamento' : currentStep;

  const handleShipping = (newShipping: OrderShipping) => {
    setShipping(newShipping);
    setQuoteZipCode(newShipping.zipCode);
    goToStep('pagamento');
  };

  const handlePayment = (newPayment: CheckoutPayment) => {
    setPayment(newPayment);
    setPaymentMethod(newPayment.method);
    goToStep('revisao');
  };

  const placeOrder = () => {
    if (!payment) return;
    createOrder({
      shipping,
      paymentMethod: payment.method,
      card: payment.card,
      installments: payment.method === 'CARD' ? payment.installments : undefined,
    });
  };

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="flex flex-col gap-8">
        <CheckoutStepper currentStep={step} />
        {step === 'entrega' && (
          <ShippingStep
            defaultShipping={shipping}
            onZipCodeChange={setQuoteZipCode}
            onContinue={handleShipping}
          />
        )}
        {step === 'pagamento' && (
          <PaymentStep
            defaultPayment={payment}
            quote={quote}
            onMethodChange={setPaymentMethod}
            onBack={() => goToStep('entrega')}
            onContinue={handlePayment}
          />
        )}
        {step === 'revisao' && payment && (
          <ReviewStep
            shipping={shipping}
            payment={payment}
            items={items}
            isPlacingOrder={isPlacingOrder}
            onEditStep={goToStep}
            onConfirm={placeOrder}
          />
        )}
      </div>
      <aside
        aria-labelledby="summary-title"
        className="h-fit border border-line bg-paper-muted p-6 lg:sticky lg:top-28"
      >
        <h2 id="summary-title" className="mb-4 font-display text-xl text-ink">
          Resumo
        </h2>
        <OrderSummary quote={quote} isLoading={isQuoting} />
      </aside>
    </div>
  );
};

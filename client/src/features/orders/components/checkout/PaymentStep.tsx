import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { CreditCardIcon } from '@/shared/components/icons/CreditCardIcon';
import { PixIcon } from '@/shared/components/icons/PixIcon';
import { Button } from '@/shared/components/ui/Button';
import { PIX_DISCOUNT_PERCENT } from '@/shared/constants/store-policy.constants';
import { formatCurrency } from '@/shared/utils/format.utils';
import { maskCardExpiry, maskCardNumber, maskOnChange } from '@/shared/utils/mask.utils';
import type { CheckoutPayment } from '../../interfaces/checkout.interface';
import type { OrderQuote } from '../../interfaces/order-quote.interface';
import type { PaymentMethod } from '../../interfaces/order.interface';
import {
  PaymentSchema,
  type PaymentFormOutput,
  type PaymentFormValues,
} from '../../schemas/payment.schema';
import { installmentOptions } from '../../utils/installments.utils';
import { isPaymentMethod } from '../../utils/payment-method.utils';
import { CardFields } from './CardFields';
import { PaymentMethodOption } from './PaymentMethodOption';

interface PaymentStepProps {
  defaultPayment?: CheckoutPayment;
  /** Quote of the selected method: the Pix discount or the card installments. */
  quote?: OrderQuote;
  onMethodChange: (method: PaymentMethod) => void;
  onBack: () => void;
  onContinue: (payment: CheckoutPayment) => void;
}

const toDefaultValues = (payment?: CheckoutPayment): PaymentFormValues =>
  payment?.method === 'CARD' && payment.card
    ? { method: 'CARD', card: payment.card, installments: String(payment.installments) }
    : { method: 'PIX' };

/** Second step: Pix (with its discount) or a test card with installments. */
export const PaymentStep = ({
  defaultPayment,
  quote,
  onMethodChange,
  onBack,
  onContinue,
}: PaymentStepProps) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<PaymentFormValues, unknown, PaymentFormOutput>({
    resolver: zodResolver(PaymentSchema),
    defaultValues: toDefaultValues(defaultPayment),
    shouldUnregister: true,
  });
  const method = useWatch({ control, name: 'method' });
  const isCard = method === 'CARD';
  const methodField = register('method', {
    onChange: (event: { target: HTMLInputElement }) => {
      const { value } = event.target;
      if (isPaymentMethod(value)) onMethodChange(value);
    },
  });
  const cardErrors = 'card' in errors ? errors : undefined;

  const submitPayment = (payment: PaymentFormOutput) =>
    onContinue(
      payment.method === 'CARD'
        ? { method: 'CARD', card: payment.card, installments: payment.installments }
        : { method: 'PIX', installments: 1 },
    );

  return (
    <form onSubmit={handleSubmit(submitPayment)} noValidate className="flex flex-col gap-5">
      <h2 className="font-display text-2xl text-ink">Como você quer pagar?</h2>
      <fieldset className="grid gap-3 sm:grid-cols-2">
        <legend className="sr-only">Forma de pagamento</legend>
        <PaymentMethodOption
          value="PIX"
          isSelected={!isCard}
          title="Pix"
          description={
            !isCard && quote?.discount
              ? `Você economiza ${formatCurrency(quote.discount)}`
              : `${PIX_DISCOUNT_PERCENT}% de desconto nos produtos`
          }
          icon={<PixIcon />}
          field={methodField}
        />
        <PaymentMethodOption
          value="CARD"
          isSelected={isCard}
          title="Cartão de crédito"
          description={
            isCard && quote ? `Em até ${quote.maxInstallments}x sem juros` : 'Parcelado sem juros'
          }
          icon={<CreditCardIcon />}
          field={methodField}
        />
      </fieldset>

      {isCard && (
        <CardFields
          fields={{
            number: register('card.number', { onChange: maskOnChange(maskCardNumber) }),
            holderName: register('card.holderName'),
            expiry: register('card.expiry', { onChange: maskOnChange(maskCardExpiry) }),
            cvv: register('card.cvv'),
            installments: register('installments'),
          }}
          errors={{
            number: cardErrors?.card?.number?.message,
            holderName: cardErrors?.card?.holderName?.message,
            expiry: cardErrors?.card?.expiry?.message,
            cvv: cardErrors?.card?.cvv?.message,
            installments: cardErrors?.installments?.message,
          }}
          installmentOptions={quote ? installmentOptions(quote.total, quote.maxInstallments) : []}
        />
      )}
      {!isCard && (
        <p className="text-smoke">
          O código Pix aparece depois de confirmar o pedido. Nesta loja de teste, um botão simula o
          pagamento.
        </p>
      )}

      <div className="flex flex-wrap justify-between gap-3">
        <Button variant="ghost" onClick={onBack}>
          Voltar
        </Button>
        <Button type="submit">Revisar pedido</Button>
      </div>
    </form>
  );
};

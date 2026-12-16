import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button } from '@/shared/components/ui/Button';
import { formatCurrency } from '@/shared/utils/format.utils';
import { maskCardExpiry, maskCardNumber, maskOnChange } from '@/shared/utils/mask.utils';
import { usePayOrderWithCard } from '../../hooks/mutations/usePayOrderWithCard';
import type { Order } from '../../interfaces/order.interface';
import {
  CardPaymentSchema,
  type CardPaymentFormOutput,
  type CardPaymentFormValues,
} from '../../schemas/payment.schema';
import { CardFields } from '../checkout/CardFields';

interface CardRetryFormProps {
  order: Order;
}

/** After a declined card: pay the same order, in the same installments, with another card. */
export const CardRetryForm = ({ order }: CardRetryFormProps) => {
  const { mutate: payWithCard, isPending } = usePayOrderWithCard();
  const installments = order.payment?.installments ?? 1;
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CardPaymentFormValues, unknown, CardPaymentFormOutput>({
    resolver: zodResolver(CardPaymentSchema),
    defaultValues: {
      method: 'CARD',
      card: { number: '', holderName: '', expiry: '', cvv: '' },
      installments: String(installments),
    },
  });

  const submitCard = ({ card }: CardPaymentFormOutput) =>
    payWithCard({ orderId: order.id, card, installments });

  return (
    <form
      onSubmit={handleSubmit(submitCard)}
      noValidate
      aria-labelledby="card-retry-title"
      className="flex flex-col gap-4 border-2 border-ink p-6"
    >
      <h2 id="card-retry-title" className="font-display text-xl font-bold text-ink">
        Tentar com outro cartão
      </h2>
      <p className="text-smoke">
        {installments}x de {formatCurrency(order.total / installments)}, como no pedido.
      </p>
      <CardFields
        fields={{
          number: register('card.number', { onChange: maskOnChange(maskCardNumber) }),
          holderName: register('card.holderName'),
          expiry: register('card.expiry', { onChange: maskOnChange(maskCardExpiry) }),
          cvv: register('card.cvv'),
        }}
        errors={{
          number: errors.card?.number?.message,
          holderName: errors.card?.holderName?.message,
          expiry: errors.card?.expiry?.message,
          cvv: errors.card?.cvv?.message,
        }}
      />
      <Button type="submit" isLoading={isPending} className="self-end">
        Pagar agora
      </Button>
    </form>
  );
};

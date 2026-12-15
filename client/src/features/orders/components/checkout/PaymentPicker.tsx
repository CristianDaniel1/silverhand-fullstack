import { useState } from 'react';
import { CreditCardIcon } from '@/shared/components/icons/CreditCardIcon';
import { LockIcon } from '@/shared/components/icons/LockIcon';
import { PixIcon } from '@/shared/components/icons/PixIcon';
import { Button } from '@/shared/components/legacy-ui/Button';
import { cn } from '@/shared/lib/cn';
import type { PaymentMethod } from '../../interfaces/order.interface';
import {
  IDLE_PAYMENT_OPTION_CLASSES,
  PAYMENT_OPTION_CLASSES,
  SELECTED_PAYMENT_OPTION_CLASSES,
} from '../../styles/payment-picker.styles';

interface PaymentPickerProps {
  onPlaceOrder: (paymentMethod: PaymentMethod) => void;
}

// Card checkout (card form and installments) arrives with the new checkout in stage 7.
export const PaymentPicker = ({ onPlaceOrder }: PaymentPickerProps) => {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(null);

  const handleConfirm = () => {
    if (paymentMethod) onPlaceOrder(paymentMethod);
  };

  return (
    <div>
      <h3 className="pb-5 text-lg font-medium text-secundary/80">Formas de Pagamento</h3>
      <ul className="grid grid-cols-2 gap-3 pb-6 font-medium text-secundary/80">
        <li className="flex h-full w-full justify-center">
          <button
            type="button"
            aria-pressed={paymentMethod === 'PIX'}
            onClick={() => setPaymentMethod('PIX')}
            className={cn(
              PAYMENT_OPTION_CLASSES,
              paymentMethod === 'PIX'
                ? SELECTED_PAYMENT_OPTION_CLASSES
                : IDLE_PAYMENT_OPTION_CLASSES,
            )}
          >
            <PixIcon /> Pix
          </button>
        </li>
        <li className="flex h-full w-full justify-center">
          <button
            type="button"
            disabled
            title="Pagamento com cartão chega com o novo checkout"
            className={cn(
              PAYMENT_OPTION_CLASSES,
              'cursor-not-allowed border-secundary/10 text-secundary/40',
            )}
          >
            <CreditCardIcon /> Cartão (em breve)
          </button>
        </li>
      </ul>
      <Button
        bgColor
        disabled={!paymentMethod}
        onClick={handleConfirm}
        className="flex w-full items-center justify-center gap-3 disabled:bg-slate-300 disabled:hover:border-slate-700 disabled:hover:bg-slate-400 disabled:hover:text-secundary"
      >
        {!paymentMethod && <LockIcon />} Confirmar Pedido
      </Button>
    </div>
  );
};

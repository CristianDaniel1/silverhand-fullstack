import { useState } from 'react';
import type { PaymentMethod } from '../../types';
import { CreditCardIcon } from '../icons/CreditCardIcon.tsx';
import { LockIcon } from '../icons/LockIcon.tsx';
import { PixIcon } from '../icons/PixIcon.tsx';
import { Button } from '../ui/Button.tsx';

const classes =
  'flex items-center justify-center gap-2 px-3 py-2 duration-200 rounded-md w-full h-full border-2';

const selectedClasses = 'bg-slate-200 border-slate-600 text-slate-600';
const idleClasses =
  'border-secundary/20 hover:text-slate-700 hover:border-slate-700 active:text-slate-700';

interface PaymentProps {
  onPlaceOrder: (paymentMethod: PaymentMethod) => void;
}

// Card checkout (card form and installments) arrives with the new checkout in stage 7.
export const Payment = ({ onPlaceOrder }: PaymentProps) => {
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
            className={`${classes} ${paymentMethod === 'PIX' ? selectedClasses : idleClasses}`}
          >
            <PixIcon /> Pix
          </button>
        </li>
        <li className="flex h-full w-full justify-center">
          <button
            type="button"
            disabled
            title="Pagamento com cartão chega com o novo checkout"
            className={`${classes} cursor-not-allowed border-secundary/10 text-secundary/40`}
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

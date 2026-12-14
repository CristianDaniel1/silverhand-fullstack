import { useState } from 'react';
import { CreditCardIcon } from '../icons/CreditCardIcon.tsx';
import { PixIcon } from '../icons/PixIcon.tsx';
import { PrayingIcon } from '../icons/PrayingIcon.tsx';
import { Button } from '../ui/Button.tsx';
import { LockIcon } from '../icons/LockIcon.tsx';

export type PaymentMethods = 'Pix' | 'Cartão' | 'Deus' | null;

const classes =
  'flex items-center justify-center gap-2 px-3 py-2 duration-200 rounded-md w-full h-full border-2';

interface PaymentProps {
  onPlaceOrder: () => void;
}

export const Payment = ({ onPlaceOrder }: PaymentProps) => {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethods>(null);

  function handleClick(method: PaymentMethods) {
    setPaymentMethod(method);
  }

  return (
    <div>
      <h3 className="pb-5 text-lg font-medium text-secundary/80">Formas de Pagamento</h3>
      <ul className="grid grid-cols-3 gap-3 pb-6 font-medium text-secundary/80">
        <li className="flex h-full w-full justify-center">
          <button
            onClick={() => handleClick('Pix')}
            className={`${classes} ${
              paymentMethod === 'Pix'
                ? 'border-slate-600 bg-slate-200 text-slate-600'
                : 'border-secundary/20 hover:border-slate-700 hover:text-slate-700 active:text-slate-700'
            }`}
          >
            <PixIcon /> Pix
          </button>
        </li>
        <li className="flex h-full w-full justify-center">
          <button
            onClick={() => handleClick('Cartão')}
            className={`${classes} ${
              paymentMethod === 'Cartão'
                ? 'border-slate-600 bg-slate-200 text-slate-600'
                : 'border-secundary/20 hover:border-slate-700 hover:text-slate-700 active:text-slate-700'
            }`}
          >
            <CreditCardIcon /> Cartão
          </button>
        </li>
        <li className="flex h-full w-full justify-center">
          <button
            onClick={() => handleClick('Deus')}
            className={`${classes} ${
              paymentMethod === 'Deus'
                ? 'border-slate-600 bg-slate-200 text-slate-600'
                : 'border-secundary/20 hover:border-slate-700 hover:text-slate-700 active:text-slate-700'
            }`}
          >
            <PrayingIcon /> Deus
          </button>
        </li>
      </ul>
      <Button
        bgColor
        disabled={!paymentMethod}
        onClick={onPlaceOrder}
        className="flex w-full items-center justify-center gap-3 disabled:bg-slate-300 disabled:hover:border-slate-700 disabled:hover:bg-slate-400 disabled:hover:text-secundary"
      >
        {!paymentMethod && <LockIcon />} Confirmar Pedido
      </Button>
    </div>
  );
};

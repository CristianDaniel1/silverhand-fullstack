import type { Instrument } from '@/shared/interfaces/instrument.interface';
import { CreditCardIcon } from '@/shared/components/icons/CreditCardIcon';
import { PackageIcon } from '@/shared/components/icons/PackageIcon';
import { PixIcon } from '@/shared/components/icons/PixIcon';
import {
  FREE_SHIPPING_FROM,
  PIX_DISCOUNT_PERCENT,
} from '@/shared/constants/store-policy.constants';
import { formatCurrency } from '@/shared/utils/format.utils';

interface PurchaseConditionsProps {
  instrument: Pick<Instrument, 'price' | 'pixPrice' | 'maxInstallments'>;
}

/** How the instrument can be paid and shipped, with the store's real conditions. */
export const PurchaseConditions = ({ instrument }: PurchaseConditionsProps) => {
  const shipsFree = instrument.price >= FREE_SHIPPING_FROM;

  return (
    <section
      aria-labelledby="conditions-title"
      className="flex flex-col gap-3 border-t border-line pt-5"
    >
      <h2
        id="conditions-title"
        className="text-sm font-semibold tracking-widest text-ink uppercase"
      >
        Pagamento e entrega
      </h2>
      <ul className="flex flex-col gap-3 text-ink">
        <li className="flex items-center gap-3">
          <PixIcon className="size-7 shrink-0 text-ember-deep" />
          <span>
            <strong>Pix:</strong> {formatCurrency(instrument.pixPrice)} ({PIX_DISCOUNT_PERCENT}% de
            desconto)
          </span>
        </li>
        <li className="flex items-center gap-3">
          <CreditCardIcon className="size-7 shrink-0 text-ember-deep" />
          <span>
            <strong>Cartão:</strong> até {instrument.maxInstallments}x de{' '}
            {formatCurrency(instrument.price / instrument.maxInstallments)} sem juros
          </span>
        </li>
        <li className="flex items-center gap-3">
          <PackageIcon className="size-7 shrink-0 text-ember-deep" />
          <span>
            <strong>Frete:</strong>{' '}
            {shipsFree
              ? 'grátis para todo o Brasil'
              : `grátis acima de ${formatCurrency(FREE_SHIPPING_FROM)}; o valor sai no checkout pelo CEP`}
          </span>
        </li>
      </ul>
      <p className="text-sm text-smoke">
        Loja de demonstração: nenhum pagamento é cobrado de verdade.
      </p>
    </section>
  );
};

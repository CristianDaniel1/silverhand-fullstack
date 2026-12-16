import type { Instrument } from '@/shared/interfaces/instrument.interface';
import { cn } from '@/shared/lib/cn';
import { formatCurrency } from '@/shared/utils/format.utils';

interface InstrumentPriceProps {
  instrument: Pick<Instrument, 'price' | 'pixPrice' | 'maxInstallments'>;
  size?: 'sm' | 'lg';
  className?: string;
}

/** Card price, Pix price and installments, all as the API will charge them. */
export const InstrumentPrice = ({ instrument, size = 'sm', className }: InstrumentPriceProps) => {
  const { price, pixPrice, maxInstallments } = instrument;
  const installmentValue = price / maxInstallments;
  const isLarge = size === 'lg';

  return (
    <div className={cn('flex flex-col gap-0.5', className)}>
      <p
        className={cn(
          'font-display font-bold tracking-tight text-ink',
          isLarge ? 'text-4xl' : 'text-xl',
        )}
      >
        {formatCurrency(price)}
      </p>
      <p className={cn('text-smoke', isLarge ? 'text-base' : 'text-sm')}>
        <span className="font-semibold text-success">{formatCurrency(pixPrice)}</span> no Pix
      </p>
      {maxInstallments > 1 && (
        <p className={cn('text-smoke', isLarge ? 'text-base' : 'text-sm')}>
          ou {maxInstallments}x de {formatCurrency(installmentValue)} sem juros
        </p>
      )}
    </div>
  );
};

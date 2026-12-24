import type { Instrument } from '@/shared/interfaces/instrument.interface';
import { cn } from '@/shared/lib/cn';
import { formatCurrency } from '@/shared/utils/format.utils';

interface InstrumentPriceProps {
  instrument: Pick<Instrument, 'price' | 'pixPrice' | 'maxInstallments'>;
  size?: 'sm' | 'lg';
  className?: string;
}

/**
 * Card price and Pix price, as the API will charge them. The large size (product page)
 * also lists the installments; cards leave them out to stay clean.
 */
export const InstrumentPrice = ({ instrument, size = 'sm', className }: InstrumentPriceProps) => {
  const { price, pixPrice, maxInstallments } = instrument;
  const installmentValue = price / maxInstallments;
  const isLarge = size === 'lg';
  const detailClassName = cn('text-smoke', isLarge ? 'text-base' : 'text-sm');

  return (
    <div className={cn('flex flex-col gap-0.5', className)}>
      <p
        className={cn(
          'font-semibold text-gold tabular-nums',
          isLarge ? 'text-4xl' : 'text-base min-[360px]:text-xl',
        )}
      >
        {formatCurrency(price)}
      </p>
      <p className={detailClassName}>
        <span className="font-semibold text-success">{formatCurrency(pixPrice)}</span> no Pix
      </p>
      {isLarge && maxInstallments > 1 && (
        <p className={detailClassName}>
          ou {maxInstallments}x de {formatCurrency(installmentValue)} sem juros
        </p>
      )}
    </div>
  );
};

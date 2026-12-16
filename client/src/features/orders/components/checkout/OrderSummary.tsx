import { Skeleton } from '@/shared/components/ui/Skeleton';
import { formatCurrency } from '@/shared/utils/format.utils';
import type { OrderQuote } from '../../interfaces/order-quote.interface';

interface OrderSummaryProps {
  quote?: OrderQuote;
  isLoading: boolean;
}

/** Totals exactly as the API will charge them. */
export const OrderSummary = ({ quote, isLoading }: OrderSummaryProps) => {
  if (!quote) {
    return isLoading ? (
      <Skeleton className="h-40" />
    ) : (
      <p className="text-sm text-smoke">Informe o CEP para calcular o frete.</p>
    );
  }

  return (
    <dl className="flex flex-col gap-3" aria-busy={isLoading || undefined}>
      <div className="flex justify-between">
        <dt className="text-smoke">Produtos</dt>
        <dd className="tabular-nums">{formatCurrency(quote.subtotal)}</dd>
      </div>
      {quote.discount > 0 && (
        <div className="flex justify-between text-success">
          <dt>Desconto no Pix</dt>
          <dd className="tabular-nums">− {formatCurrency(quote.discount)}</dd>
        </div>
      )}
      <div className="flex justify-between">
        <dt className="text-smoke">Frete</dt>
        <dd className="tabular-nums">
          {quote.shippingCost ? formatCurrency(quote.shippingCost) : 'Grátis'}
        </dd>
      </div>
      <div className="flex items-baseline justify-between border-t border-line pt-3">
        <dt className="font-semibold">Total</dt>
        <dd className="font-display text-2xl font-bold tabular-nums">
          {formatCurrency(quote.total)}
        </dd>
      </div>
    </dl>
  );
};

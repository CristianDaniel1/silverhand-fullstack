import { Link } from 'react-router';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { Skeleton } from '@/shared/components/ui/Skeleton';
import { adminInstrumentRoute } from '@/shared/constants/routes.constants';
import { cn } from '@/shared/lib/cn';
import { useAdminSummary } from '../hooks/queries/useAdminSummary';

/**
 * Instruments for sale that are running out, each linking to its edit page. Hidden when the
 * summary fails: the cards above it already show the error and the retry.
 */
export const LowStockList = () => {
  const { data: summary, isPending } = useAdminSummary();

  if (isPending) return <Skeleton className="h-40" />;
  if (!summary) return null;

  if (!summary.lowStock.length) {
    return <EmptyState title="Estoque em dia" description="Nenhum instrumento acabando." />;
  }

  return (
    <ul className="divide-y divide-line border-y border-line">
      {summary.lowStock.map((instrument) => (
        <li key={instrument.id} className="flex items-center justify-between gap-4 py-3">
          <Link
            to={adminInstrumentRoute(instrument.id)}
            className="min-w-0 font-semibold text-ink underline decoration-line underline-offset-4 hover:text-ember-deep hover:decoration-ember-deep"
          >
            {instrument.name}
          </Link>
          <span
            className={cn(
              'shrink-0 font-semibold tabular-nums',
              instrument.stock === 0 ? 'text-danger' : 'text-ink',
            )}
          >
            {instrument.stock === 0 ? 'Esgotado' : `${instrument.stock} em estoque`}
          </span>
        </li>
      ))}
    </ul>
  );
};

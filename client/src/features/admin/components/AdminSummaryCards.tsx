import { Link } from 'react-router';
import { ErrorState } from '@/shared/components/ui/ErrorState';
import { Skeleton } from '@/shared/components/ui/Skeleton';
import { ADMIN_ROUTES } from '@/shared/constants/routes.constants';
import { formatCurrency } from '@/shared/utils/format.utils';
import { useAdminSummary } from '../hooks/queries/useAdminSummary';

const CARD_CLASSES =
  'flex flex-col gap-1 border border-line p-4 transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-ember';

/** The numbers the admin checks first; each card opens the list behind it. */
export const AdminSummaryCards = () => {
  const { data: summary, isPending, isError, refetch } = useAdminSummary();

  if (isPending) return <Skeleton className="h-28" />;

  if (isError) {
    return (
      <ErrorState
        description="Não foi possível carregar o resumo."
        onRetry={() => void refetch()}
      />
    );
  }

  const { ordersByStatus } = summary;
  const cards = [
    {
      label: 'Aguardando pagamento',
      value: String(ordersByStatus.PENDING_PAYMENT),
      to: `${ADMIN_ROUTES.orders}?status=PENDING_PAYMENT`,
    },
    {
      label: 'Pagos, a enviar',
      value: String(ordersByStatus.PAID),
      to: `${ADMIN_ROUTES.orders}?status=PAID`,
    },
    {
      label: 'Faturamento',
      value: formatCurrency(summary.revenue),
      to: ADMIN_ROUTES.orders,
    },
    {
      label: 'Estoque baixo',
      value: String(summary.lowStock.length),
      to: '#estoque-baixo',
    },
  ];

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <li key={card.label}>
          <Link to={card.to} className={CARD_CLASSES}>
            <span className="text-sm text-smoke">{card.label}</span>
            <span className="font-display text-3xl font-bold text-ink tabular-nums">
              {card.value}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
};

import { EmptyState } from '@/shared/components/ui/EmptyState';
import { ErrorState } from '@/shared/components/ui/ErrorState';
import { Skeleton } from '@/shared/components/ui/Skeleton';
import { RECENT_ORDERS_COUNT } from '../../constants/orders.constants';
import { useStoreOrders } from '../../hooks/queries/useStoreOrders';
import { StoreOrdersTable } from './StoreOrdersTable';

/** The latest orders of the store, for the admin dashboard. */
export const RecentOrders = () => {
  const { data, isPending, isError, refetch } = useStoreOrders({ limit: RECENT_ORDERS_COUNT });

  if (isPending) return <Skeleton className="h-48" />;

  if (isError) {
    return (
      <ErrorState
        description="Não foi possível carregar os pedidos."
        onRetry={() => void refetch()}
      />
    );
  }

  if (!data.items.length) return <EmptyState title="Nenhum pedido ainda" />;

  return <StoreOrdersTable orders={data.items} caption="Pedidos mais recentes" />;
};

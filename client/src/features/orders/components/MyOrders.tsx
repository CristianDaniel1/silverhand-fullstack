import { ButtonLink } from '@/shared/components/ui/ButtonLink';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { ErrorState } from '@/shared/components/ui/ErrorState';
import { Skeleton } from '@/shared/components/ui/Skeleton';
import { ROUTES } from '@/shared/constants/routes.constants';
import { useJohnnyLine } from '@/shared/hooks/useJohnnyLine';
import { useMyOrders } from '../hooks/queries/useMyOrders';
import { OrderCard } from './OrderCard';

/** Order history of the signed-in customer. */
export const MyOrders = () => {
  const { data: orders, isPending, isError, refetch } = useMyOrders();
  const emptyLine = useJohnnyLine('emptyOrders');

  if (isPending) {
    return (
      <div className="flex flex-col gap-3" aria-label="Carregando pedidos">
        <Skeleton className="h-20" />
        <Skeleton className="h-20" />
      </div>
    );
  }

  if (isError) {
    return (
      <ErrorState
        description="Não foi possível carregar seus pedidos."
        onRetry={() => void refetch()}
      />
    );
  }

  if (!orders.length) {
    return (
      <EmptyState
        title="Nenhum pedido ainda"
        johnnyLine={emptyLine}
        action={<ButtonLink to={ROUTES.catalog}>Ver instrumentos</ButtonLink>}
      />
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}
    </ul>
  );
};

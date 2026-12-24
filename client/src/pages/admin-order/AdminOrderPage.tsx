import { useParams } from 'react-router';
import { AdminOrderDetails, useOrder } from '@/features/orders/admin';
import { ButtonLink } from '@/shared/components/ui/ButtonLink';
import { ErrorState } from '@/shared/components/ui/ErrorState';
import { Skeleton } from '@/shared/components/ui/Skeleton';
import { PrivatePageMeta } from '@/shared/components/seo/PrivatePageMeta';
import { ADMIN_ROUTES } from '@/shared/constants/routes.constants';

export const AdminOrderPage = () => {
  const { orderId = '' } = useParams();
  const { data: order, isPending, isError, error, refetch } = useOrder(orderId);

  return (
    <div className="flex flex-col gap-6">
      <PrivatePageMeta title="Pedido" section="Painel" />
      <ButtonLink to={ADMIN_ROUTES.orders} variant="ghost" size="sm" className="self-start">
        ← Pedidos
      </ButtonLink>
      {isPending && <Skeleton className="h-96" />}
      {isError && (
        <ErrorState
          title="Pedido não encontrado"
          description={error.message}
          onRetry={() => void refetch()}
        />
      )}
      {order && <AdminOrderDetails order={order} />}
    </div>
  );
};

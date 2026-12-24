import { useParams } from 'react-router';
import { OrderDetails, useOrder } from '@/features/orders';
import { ButtonLink } from '@/shared/components/ui/ButtonLink';
import { ErrorState } from '@/shared/components/ui/ErrorState';
import { Skeleton } from '@/shared/components/ui/Skeleton';
import { PrivatePageMeta } from '@/shared/components/seo/PrivatePageMeta';
import { MY_ORDERS_ROUTE } from '@/shared/constants/routes.constants';

/** Order confirmation and tracking. */
export const OrderPage = () => {
  const { orderId = '' } = useParams();
  const { data: order, isPending, isError, error, refetch } = useOrder(orderId);

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
      <PrivatePageMeta title="Pedido" />
      {isPending && <Skeleton className="h-96" />}
      {isError && (
        <ErrorState
          title="Pedido não encontrado"
          description={error.message}
          onRetry={() => void refetch()}
        />
      )}
      {order && <OrderDetails order={order} />}
      <ButtonLink to={MY_ORDERS_ROUTE} variant="ghost" className="self-start">
        ← Todos os meus pedidos
      </ButtonLink>
    </main>
  );
};

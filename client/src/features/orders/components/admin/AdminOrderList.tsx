import type { ChangeEvent } from 'react';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { ErrorState } from '@/shared/components/ui/ErrorState';
import { Pagination } from '@/shared/components/ui/Pagination';
import { Select } from '@/shared/components/ui/Select';
import { Skeleton } from '@/shared/components/ui/Skeleton';
import { cn } from '@/shared/lib/cn';
import { ORDER_STATUS_LABELS } from '../../data/order-status.data';
import { useStoreOrders } from '../../hooks/queries/useStoreOrders';
import { useStoreOrderParams } from '../../hooks/useStoreOrderParams';
import { isOrderStatus } from '../../utils/order-status.utils';
import { StoreOrdersTable } from './StoreOrdersTable';

const STATUS_OPTIONS = Object.entries(ORDER_STATUS_LABELS).map(([value, label]) => ({
  value,
  label,
}));

/** Every order of the store, filtered by status and paginated through the URL. */
export const AdminOrderList = () => {
  const { status, page, setStatus, setPage } = useStoreOrderParams();
  const { data, isPending, isError, isPlaceholderData, refetch } = useStoreOrders({
    status,
    page,
  });

  const handleStatusChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const { value } = event.target;
    setStatus(isOrderStatus(value) ? value : undefined);
  };

  return (
    <div className="flex flex-col gap-6">
      <Select
        id="orders-status"
        label="Status"
        placeholder="Todos os status"
        options={STATUS_OPTIONS}
        value={status ?? ''}
        onChange={handleStatusChange}
        className="sm:w-64"
      />
      {isPending && <Skeleton className="h-64" />}
      {isError && (
        <ErrorState
          description="Não foi possível carregar os pedidos."
          onRetry={() => void refetch()}
        />
      )}
      {data && !data.items.length && (
        <EmptyState
          title="Nenhum pedido"
          description={status ? 'Nenhum pedido com este status.' : 'A loja ainda não vendeu.'}
        />
      )}
      {data && data.items.length > 0 && (
        <div className={cn('flex flex-col gap-4', isPlaceholderData && 'opacity-60')}>
          <p className="text-sm text-smoke">
            {data.total} {data.total === 1 ? 'pedido' : 'pedidos'}
          </p>
          <StoreOrdersTable orders={data.items} caption="Pedidos da loja" />
          <Pagination
            page={data.page}
            lastPage={data.lastPage}
            onPageChange={setPage}
            label="pedidos"
          />
        </div>
      )}
    </div>
  );
};

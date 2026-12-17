import { useState } from 'react';
import { Button } from '@/shared/components/ui/Button';
import { Dialog } from '@/shared/components/ui/Dialog';
import { ORDER_STATUS_ACTIONS } from '../../data/order-status-actions.data';
import type { Order, OrderStatus } from '../../interfaces/order.interface';
import { useUpdateOrderStatus } from '../../hooks/mutations/useUpdateOrderStatus';

interface OrderStatusActionsProps {
  order: Order;
}

/** One button per status the API allows next. Cancel and refund ask for confirmation. */
export const OrderStatusActions = ({ order }: OrderStatusActionsProps) => {
  const [pendingStatus, setPendingStatus] = useState<OrderStatus>();
  const { mutate: updateStatus, isPending, variables } = useUpdateOrderStatus();
  const confirmingAction = pendingStatus && ORDER_STATUS_ACTIONS[pendingStatus];

  if (!order.nextStatuses.length) {
    return <p className="text-smoke">Este pedido está encerrado; não há próximos passos.</p>;
  }

  const moveTo = (status: OrderStatus) =>
    updateStatus({ orderId: order.id, status }, { onSettled: () => setPendingStatus(undefined) });

  const handleClick = (status: OrderStatus) => {
    if (ORDER_STATUS_ACTIONS[status].confirmation) setPendingStatus(status);
    else moveTo(status);
  };

  return (
    <div className="flex flex-wrap gap-3">
      {order.nextStatuses.map((status) => {
        const action = ORDER_STATUS_ACTIONS[status];

        return (
          <Button
            key={status}
            variant={action.confirmation ? 'ghost' : 'primary'}
            isLoading={isPending && variables?.status === status && !action.confirmation}
            disabled={isPending}
            onClick={() => handleClick(status)}
          >
            {action.label}
          </Button>
        );
      })}
      <Dialog
        isOpen={Boolean(confirmingAction)}
        onClose={() => setPendingStatus(undefined)}
        title={confirmingAction ? `${confirmingAction.label}?` : ''}
        description={confirmingAction?.confirmation}
      >
        <div className="flex justify-end gap-3 pt-4">
          <Button variant="ghost" onClick={() => setPendingStatus(undefined)}>
            Voltar
          </Button>
          <Button
            variant="danger"
            isLoading={isPending}
            onClick={() => pendingStatus && moveTo(pendingStatus)}
          >
            {confirmingAction?.label}
          </Button>
        </div>
      </Dialog>
    </div>
  );
};

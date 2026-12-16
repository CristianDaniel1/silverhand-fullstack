import { useState } from 'react';
import { Button } from '@/shared/components/ui/Button';
import { Dialog } from '@/shared/components/ui/Dialog';
import { useCancelOrder } from '../../hooks/mutations/useCancelOrder';

interface CancelOrderButtonProps {
  orderId: string;
}

/** Cancels an unpaid order after a confirmation. */
export const CancelOrderButton = ({ orderId }: CancelOrderButtonProps) => {
  const [isConfirming, setIsConfirming] = useState(false);
  const { mutate: cancelOrder, isPending } = useCancelOrder();

  const confirmCancel = () => cancelOrder(orderId, { onSettled: () => setIsConfirming(false) });

  return (
    <>
      <Button variant="ghost" onClick={() => setIsConfirming(true)}>
        Cancelar pedido
      </Button>
      <Dialog
        isOpen={isConfirming}
        onClose={() => setIsConfirming(false)}
        title="Cancelar este pedido?"
        description="Os instrumentos voltam para o estoque e o pagamento pendente é descartado."
      >
        <div className="flex justify-end gap-3 pt-4">
          <Button variant="ghost" onClick={() => setIsConfirming(false)}>
            Manter pedido
          </Button>
          <Button variant="danger" isLoading={isPending} onClick={confirmCancel}>
            Cancelar pedido
          </Button>
        </div>
      </Dialog>
    </>
  );
};

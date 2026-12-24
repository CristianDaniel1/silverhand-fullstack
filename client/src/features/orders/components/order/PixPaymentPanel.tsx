import { useState } from 'react';
import { toast } from 'sonner';
import { PixIcon } from '@/shared/components/icons/PixIcon';
import { Button } from '@/shared/components/ui/Button';
import { reportError } from '@/shared/lib/report-error';
import { formatCurrency } from '@/shared/utils/format.utils';
import { useConfirmPixPayment } from '../../hooks/mutations/useConfirmPixPayment';
import type { Order } from '../../interfaces/order.interface';

interface PixPaymentPanelProps {
  order: Order;
}

/** Simulated Pix: the "copia e cola" code and a button that plays the bank's role. */
export const PixPaymentPanel = ({ order }: PixPaymentPanelProps) => {
  const { mutate: confirmPix, isPending } = useConfirmPixPayment();
  const [hasCopied, setHasCopied] = useState(false);
  const pixCode = order.payment?.pixCode ?? '';

  const copyPixCode = async () => {
    try {
      await navigator.clipboard.writeText(pixCode);
      setHasCopied(true);
      toast.success('Código Pix copiado');
    } catch (error) {
      reportError('order: copy the Pix code', error);
      toast.error('Não foi possível copiar. Selecione o código e copie manualmente.');
    }
  };

  return (
    <section aria-labelledby="pix-title" className="flex flex-col gap-4 border-2 border-ink p-6">
      <h2 id="pix-title" className="flex items-center gap-2 font-display text-xl text-ink">
        <PixIcon /> Pague {formatCurrency(order.total)} com Pix
      </h2>
      <label htmlFor="pix-code" className="text-sm font-semibold text-ink">
        Pix copia e cola
      </label>
      <textarea
        id="pix-code"
        readOnly
        rows={3}
        value={pixCode}
        className="w-full resize-none rounded-control border border-line bg-paper-muted p-3 font-mono text-sm break-all text-ink"
      />
      <div className="flex flex-wrap gap-3">
        <Button variant="secondary" onClick={() => void copyPixCode()}>
          {hasCopied ? 'Copiado' : 'Copiar código'}
        </Button>
        <Button isLoading={isPending} onClick={() => confirmPix(order.id)}>
          Simular pagamento
        </Button>
      </div>
      <p className="text-sm text-smoke">
        Loja de teste: nenhum Pix real é gerado. “Simular pagamento” faz o papel do banco.
      </p>
    </section>
  );
};

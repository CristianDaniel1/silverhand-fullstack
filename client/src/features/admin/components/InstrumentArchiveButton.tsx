import { useState } from 'react';
import { Button } from '@/shared/components/ui/Button';
import { Dialog } from '@/shared/components/ui/Dialog';
import type { Instrument } from '@/shared/interfaces/instrument.interface';
import { useArchiveInstrument } from '../hooks/mutations/useArchiveInstrument';
import { useRestoreInstrument } from '../hooks/mutations/useRestoreInstrument';

interface InstrumentArchiveButtonProps {
  instrument: Instrument;
}

/** Takes an instrument out of the store (after a confirmation) or puts it back. */
export const InstrumentArchiveButton = ({ instrument }: InstrumentArchiveButtonProps) => {
  const [isConfirming, setIsConfirming] = useState(false);
  const archive = useArchiveInstrument();
  const restore = useRestoreInstrument();

  if (instrument.archived) {
    return (
      <Button
        variant="ghost"
        size="sm"
        isLoading={restore.isPending}
        onClick={() => restore.mutate(instrument.id)}
      >
        Restaurar
      </Button>
    );
  }

  const confirmArchive = () =>
    archive.mutate(instrument.id, { onSettled: () => setIsConfirming(false) });

  return (
    <>
      <Button variant="ghost" size="sm" onClick={() => setIsConfirming(true)}>
        Arquivar
      </Button>
      <Dialog
        isOpen={isConfirming}
        onClose={() => setIsConfirming(false)}
        title={`Arquivar ${instrument.name}?`}
        description="Ele sai da loja e dos carrinhos novos, mas continua nos pedidos já feitos. Dá para restaurar depois."
      >
        <div className="flex justify-end gap-3 pt-4">
          <Button variant="ghost" onClick={() => setIsConfirming(false)}>
            Manter na loja
          </Button>
          <Button variant="danger" isLoading={archive.isPending} onClick={confirmArchive}>
            Arquivar
          </Button>
        </div>
      </Dialog>
    </>
  );
};

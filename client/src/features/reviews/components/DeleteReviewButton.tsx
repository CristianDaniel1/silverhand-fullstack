import { useState } from 'react';
import { Button } from '@/shared/components/ui/Button';
import { Dialog } from '@/shared/components/ui/Dialog';
import { useDeleteReview } from '../hooks/mutations/useDeleteReview';

interface DeleteReviewButtonProps {
  instrumentId: number;
}

/** Deletes the user's review after a confirmation. */
export const DeleteReviewButton = ({ instrumentId }: DeleteReviewButtonProps) => {
  const [isConfirming, setIsConfirming] = useState(false);
  const { mutate: deleteReview, isPending } = useDeleteReview();

  const confirmDelete = () =>
    deleteReview(instrumentId, { onSettled: () => setIsConfirming(false) });

  return (
    <>
      <Button variant="ghost" size="sm" onClick={() => setIsConfirming(true)}>
        Excluir
      </Button>
      <Dialog
        isOpen={isConfirming}
        onClose={() => setIsConfirming(false)}
        title="Excluir sua avaliação?"
        description="Ela sai da página do produto e da média de notas. Você pode avaliar de novo depois."
      >
        <div className="flex justify-end gap-3 pt-4">
          <Button variant="ghost" onClick={() => setIsConfirming(false)}>
            Manter
          </Button>
          <Button variant="danger" isLoading={isPending} onClick={confirmDelete}>
            Excluir
          </Button>
        </div>
      </Dialog>
    </>
  );
};

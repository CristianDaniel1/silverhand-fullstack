import { useEffect, useId, useRef, type MouseEvent, type ReactNode } from 'react';
import { cn } from '../../lib/cn';

export type DialogPlacement = 'center' | 'right';

export interface DialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  placement?: DialogPlacement;
  className?: string;
  children: ReactNode;
}

const PLACEMENT_CLASSES: Record<DialogPlacement, string> = {
  center: 'm-auto w-[min(32rem,calc(100%-2rem))] rounded-control',
  right: 'my-0 mr-0 ml-auto h-dvh max-h-dvh w-[min(28rem,100%)]',
};

/**
 * Modal built on the native `<dialog>`: the browser traps focus, closes on Esc and
 * returns focus to the element that opened it.
 */
export const Dialog = ({
  isOpen,
  onClose,
  title,
  description,
  placement = 'center',
  className,
  children,
}: DialogProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  // The dialog has no padding, so a click whose target is the dialog itself hit the backdrop.
  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onClose={onClose}
      onClick={handleBackdropClick}
      className={cn(
        'max-w-none bg-paper p-0 text-ink shadow-2xl backdrop:bg-ink/70',
        PLACEMENT_CLASSES[placement],
        className,
      )}
    >
      <div className="flex h-full flex-col gap-4 p-6">
        <header className="flex items-start justify-between gap-4">
          <div>
            <h2 id={titleId} className="font-display text-2xl font-bold tracking-tight">
              {title}
            </h2>
            {description && (
              <p id={descriptionId} className="mt-1 text-smoke">
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-control px-2 py-1 text-smoke hover:text-ink focus-visible:outline-2 focus-visible:outline-ember"
          >
            <span aria-hidden="true">✕</span>
            <span className="sr-only">Fechar</span>
          </button>
        </header>
        <div className="flex-1 overflow-y-auto">{children}</div>
      </div>
    </dialog>
  );
};

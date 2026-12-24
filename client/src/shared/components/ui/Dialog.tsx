import { useEffect, useId, useRef, type MouseEvent, type ReactNode } from 'react';
import type { Surface } from '../../interfaces/surface.interface';
import { cn } from '../../lib/cn';
import type { DialogPlacement } from './interfaces/dialog.interface';
import { PLACEMENT_CLASSES } from './styles/dialog.styles';

export interface DialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  placement?: DialogPlacement;
  surface?: Surface;
  className?: string;
  children: ReactNode;
}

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
  surface = 'light',
  className,
  children,
}: DialogProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const isDark = surface === 'dark';

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  /** The dialog has no padding, so a click whose target is the dialog itself hit the backdrop. */
  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      data-placement={placement}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onClose={onClose}
      onClick={handleBackdropClick}
      className={cn(
        'max-w-none p-0 text-left shadow-2xl backdrop:bg-ink/70',
        isDark ? 'bg-ink text-bone' : 'bg-paper text-ink',
        PLACEMENT_CLASSES[placement],
        className,
      )}
    >
      <div className="flex h-full flex-col gap-4 p-6">
        <header className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 id={titleId} className="font-display text-2xl">
              {title}
            </h2>
            {description && (
              <p id={descriptionId} className={cn('mt-1', isDark ? 'text-chrome' : 'text-smoke')}>
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className={cn(
              'rounded-control px-2 py-1 focus-visible:outline-2 focus-visible:outline-ember',
              isDark ? 'text-chrome hover:text-bone' : 'text-smoke hover:text-ink',
            )}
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

import { cn } from '@/shared/lib/cn';

interface BackdropProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Backdrop = ({ isOpen, onClose }: BackdropProps) => (
  <div
    aria-hidden="true"
    className={cn(
      'cart absolute top-0 left-0 z-55 h-full min-h-full w-full bg-black/60 pb-4',
      isOpen ? 'open-backdrop' : 'hide-backdrop hidden',
    )}
    onClick={onClose}
  />
);

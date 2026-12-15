import { cn } from '../../lib/cn';

interface SpinnerProps {
  /** Text read by screen readers. */
  label?: string;
  className?: string;
}

export const Spinner = ({ label = 'Carregando', className }: SpinnerProps) => (
  <span role="status" className={cn('inline-flex items-center', className)}>
    <span
      aria-hidden="true"
      className="size-5 animate-spin rounded-full border-2 border-current border-r-transparent"
    />
    <span className="sr-only">{label}</span>
  </span>
);

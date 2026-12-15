import { JohnnyQuote } from '../johnny/JohnnyQuote';
import type { Surface } from '../../interfaces/surface.interface';
import { cn } from '../../lib/cn';
import { Button } from './Button';

interface ErrorStateProps {
  title?: string;
  description?: string;
  johnnyLine?: string;
  /** Shows a "try again" button. */
  onRetry?: () => void;
  surface?: Surface;
  className?: string;
}

export const ErrorState = ({
  title = 'Algo deu errado',
  description = 'Não foi possível carregar o conteúdo.',
  johnnyLine,
  onRetry,
  surface = 'light',
  className,
}: ErrorStateProps) => {
  const isDark = surface === 'dark';

  return (
    <section
      role="alert"
      className={cn('flex flex-col items-center gap-4 px-6 py-12 text-center', className)}
    >
      <h2
        className={cn(
          'font-display text-3xl font-bold tracking-tight',
          isDark ? 'text-bone' : 'text-ink',
        )}
      >
        {title}
      </h2>
      <p className={cn('max-w-prose', isDark ? 'text-chrome' : 'text-smoke')}>{description}</p>
      {johnnyLine && <JohnnyQuote line={johnnyLine} className="max-w-md" />}
      {onRetry && (
        <Button variant="secondary" surface={surface} onClick={onRetry}>
          Tentar de novo
        </Button>
      )}
    </section>
  );
};

import type { ReactNode } from 'react';
import { JohnnyQuote } from '../johnny/JohnnyQuote';
import type { Surface } from '../../interfaces/surface.interface';
import { cn } from '../../lib/cn';

interface EmptyStateProps {
  /** Decorative illustration above the title. */
  media?: ReactNode;
  title: string;
  description?: string;
  /** Optional line from Johnny, shown after the functional message. */
  johnnyLine?: string;
  /** Call to action, such as a link back to the catalog. */
  action?: ReactNode;
  surface?: Surface;
  className?: string;
}

export const EmptyState = ({
  media,
  title,
  description,
  johnnyLine,
  action,
  surface = 'light',
  className,
}: EmptyStateProps) => {
  const isDark = surface === 'dark';

  return (
    <section className={cn('flex flex-col items-center gap-4 px-6 py-12 text-center', className)}>
      {media}
      <h2 className={cn('font-display text-3xl', isDark ? 'text-bone' : 'text-ink')}>{title}</h2>
      {description && (
        <p className={cn('max-w-prose', isDark ? 'text-chrome' : 'text-smoke')}>{description}</p>
      )}
      {johnnyLine && (
        <JohnnyQuote line={johnnyLine} surface={surface} className="max-w-md text-left" />
      )}
      {action && <div className="pt-2">{action}</div>}
    </section>
  );
};

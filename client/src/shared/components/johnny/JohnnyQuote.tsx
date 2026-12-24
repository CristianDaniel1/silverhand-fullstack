import type { Surface } from '../../interfaces/surface.interface';
import { cn } from '../../lib/cn';

interface JohnnyQuoteProps {
  line: string;
  /**
   * "dark" (photos and dark sections): blue text on a dark translucent panel, like the
   * game's subtitles. "light" (white pages): dark text with an ember rule, no panel.
   */
  surface?: Surface;
  className?: string;
}

/**
 * A line from Johnny in monospace, led by "Johnny:" and ending in a blinking cursor
 * (static with reduced motion). The cursor is decorative.
 */
export const JohnnyQuote = ({ line, surface = 'light', className }: JohnnyQuoteProps) => {
  const isDark = surface === 'dark';

  return (
    <figure
      className={cn(
        'w-fit font-mono wrap-anywhere',
        isDark
          ? 'rounded-control bg-ink/85 px-4 py-3 backdrop-blur-sm'
          : 'border-l-2 border-ember py-1 pl-4',
        className,
      )}
    >
      <blockquote className={cn('text-base text-balance', isDark ? 'text-relic' : 'text-ink')}>
        <p>
          <span className={isDark ? 'text-chrome' : 'font-semibold text-ember-deep'}>Johnny: </span>
          {line}
          <span
            aria-hidden="true"
            className={cn(
              'ml-1 inline-block h-[1em] w-[0.5em] translate-y-[0.15em] animate-caret',
              isDark ? 'bg-relic' : 'bg-ink',
            )}
          />
        </p>
      </blockquote>
    </figure>
  );
};

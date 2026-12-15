import { cn } from '../../lib/cn';

interface JohnnyQuoteProps {
  line: string;
  size?: 'md' | 'lg';
  className?: string;
}

/**
 * A line from Johnny, styled like the game's subtitles: blue monospace text on a dark,
 * translucent panel (readable on any background or photo), signed "— J." and with a
 * blinking cursor (static with reduced motion). The cursor is decorative.
 */
export const JohnnyQuote = ({ line, size = 'md', className }: JohnnyQuoteProps) => (
  <figure
    className={cn(
      'w-fit rounded-control bg-ink/85 font-mono backdrop-blur-sm',
      size === 'lg' ? 'px-5 py-4' : 'px-4 py-3',
      className,
    )}
  >
    <blockquote
      className={cn('text-balance text-relic', size === 'lg' ? 'text-xl md:text-2xl' : 'text-base')}
    >
      <p>
        {line}
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-[1em] w-[0.5em] translate-y-[0.15em] animate-caret bg-relic"
        />
      </p>
    </blockquote>
    <figcaption className="mt-2 text-sm text-chrome">— J.</figcaption>
  </figure>
);

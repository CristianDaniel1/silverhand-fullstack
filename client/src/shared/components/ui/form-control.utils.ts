import type { Surface } from '../../interfaces/surface.interface';
import { cn } from '../../lib/cn';
import type { DescribedByOptions } from './interfaces/described-by-options.interface';

/** Ids that link a control to its hint and error message, for `aria-describedby`. */
export const describedByIds = ({ id, hint, error }: DescribedByOptions) => {
  const ids = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean);
  return ids.length ? ids.join(' ') : undefined;
};

/** Shared look of text inputs, selects and textareas. */
export const controlClasses = (surface: Surface, hasError: boolean) =>
  cn(
    'w-full rounded-control border px-3 py-2.5 transition-colors duration-200',
    'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ember',
    'disabled:cursor-not-allowed disabled:opacity-60',
    surface === 'dark'
      ? 'border-stage-raised bg-stage text-bone placeholder:text-chrome/70'
      : 'border-line bg-paper text-ink placeholder:text-smoke/80',
    hasError && (surface === 'dark' ? 'border-danger-bright' : 'border-danger'),
  );

import type { Surface } from '../../interfaces/surface.interface';
import { cn } from '../../lib/cn';
import type { ButtonSize, ButtonVariant } from './interfaces/button.interface';
import { SIZE_CLASSES, VARIANT_CLASSES } from './styles/button.styles';

/** Look of a button, shared by `<Button>` and `<ButtonLink>`. */
export const buttonClasses = (variant: ButtonVariant, size: ButtonSize, surface: Surface) =>
  cn(
    'inline-flex items-center justify-center gap-2 rounded-control border-2 border-transparent font-semibold tracking-wide uppercase transition-colors duration-200 ease-snappy',
    'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ember',
    'disabled:cursor-not-allowed disabled:opacity-50',
    VARIANT_CLASSES[variant][surface],
    SIZE_CLASSES[size],
  );

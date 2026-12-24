import type { Surface } from '../../../interfaces/surface.interface';
import type { ButtonSize, ButtonVariant } from '../interfaces/button.interface';

export const VARIANT_CLASSES: Record<ButtonVariant, Record<Surface, string>> = {
  primary: {
    light: 'bg-ember text-ink hover:bg-ember-deep hover:text-paper',
    dark: 'bg-ember text-ink hover:bg-bone',
  },
  /** Ember outline that fills on hover, like the store's original buttons. */
  outline: {
    light: 'border-ember text-ember-deep hover:bg-ember hover:text-ink',
    dark: 'border-ember text-ember hover:bg-ember hover:text-ink',
  },
  secondary: {
    light: 'border-ink text-ink hover:bg-ink hover:text-paper',
    dark: 'border-bone text-bone hover:bg-bone hover:text-ink',
  },
  ghost: {
    light: 'text-ink hover:bg-paper-muted',
    dark: 'text-bone hover:bg-stage-raised',
  },
  danger: {
    light: 'bg-danger text-paper hover:bg-oxblood',
    dark: 'bg-danger-bright text-ink hover:bg-bone',
  },
};

export const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-6',
  lg: 'h-13 px-8 text-lg',
};

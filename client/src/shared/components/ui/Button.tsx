import type { ComponentPropsWithRef } from 'react';
import type { Surface } from '../../interfaces/surface.interface';
import { cn } from '../../lib/cn';
import { Spinner } from './Spinner';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ComponentPropsWithRef<'button'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  surface?: Surface;
  /** Shows a spinner and blocks clicks while an action runs. */
  isLoading?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, Record<Surface, string>> = {
  primary: {
    light: 'bg-ember text-ink hover:bg-ember-deep hover:text-paper',
    dark: 'bg-ember text-ink hover:bg-bone',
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

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-6',
  lg: 'h-13 px-8 text-lg',
};

export const Button = ({
  variant = 'primary',
  size = 'md',
  surface = 'light',
  isLoading = false,
  disabled,
  type = 'button',
  className,
  children,
  ...props
}: ButtonProps) => (
  <button
    type={type}
    disabled={disabled || isLoading}
    aria-busy={isLoading || undefined}
    className={cn(
      'inline-flex items-center justify-center gap-2 rounded-control border-2 border-transparent font-semibold tracking-wide uppercase transition-colors duration-200 ease-snappy',
      'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ember',
      'disabled:cursor-not-allowed disabled:opacity-50',
      VARIANT_CLASSES[variant][surface],
      SIZE_CLASSES[size],
      className,
    )}
    {...props}
  >
    {isLoading && <Spinner label="Processando" className="-ml-1" />}
    {children}
  </button>
);

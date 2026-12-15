import type { ComponentPropsWithRef } from 'react';
import type { Surface } from '../../interfaces/surface.interface';
import { cn } from '../../lib/cn';
import type { ButtonSize, ButtonVariant } from './interfaces/button.interface';
import { Spinner } from './Spinner';
import { SIZE_CLASSES, VARIANT_CLASSES } from './styles/button.styles';

interface ButtonProps extends ComponentPropsWithRef<'button'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  surface?: Surface;
  /** Shows a spinner and blocks clicks while an action runs. */
  isLoading?: boolean;
}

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

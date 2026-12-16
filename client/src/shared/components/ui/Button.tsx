import type { ComponentPropsWithRef } from 'react';
import type { Surface } from '../../interfaces/surface.interface';
import { cn } from '../../lib/cn';
import type { ButtonSize, ButtonVariant } from './interfaces/button.interface';
import { Spinner } from './Spinner';
import { buttonClasses } from './button.utils';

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
    className={cn(buttonClasses(variant, size, surface), className)}
    {...props}
  >
    {isLoading && <Spinner label="Processando" className="-ml-1" />}
    {children}
  </button>
);

import { Link, type LinkProps } from 'react-router';
import type { Surface } from '../../interfaces/surface.interface';
import { cn } from '../../lib/cn';
import { buttonClasses } from './button.utils';
import type { ButtonSize, ButtonVariant } from './interfaces/button.interface';

interface ButtonLinkProps extends LinkProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  surface?: Surface;
}

/** Router link with the look of a button, for calls to action that navigate. */
export const ButtonLink = ({
  variant = 'primary',
  size = 'md',
  surface = 'light',
  className,
  ...props
}: ButtonLinkProps) => (
  <Link className={cn(buttonClasses(variant, size, surface), className)} {...props} />
);

import type { ComponentPropsWithRef } from 'react';
import type { Surface } from '../../interfaces/surface.interface';
import { cn } from '../../lib/cn';
import { FormField } from './FormField';
import { controlClasses, describedByIds } from './form-control.utils';

interface InputProps extends ComponentPropsWithRef<'input'> {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  surface?: Surface;
  /** Classes of the whole field (label, control and messages), such as a grid span. */
  fieldClassName?: string;
}

export const Input = ({
  id,
  label,
  hint,
  error,
  surface = 'light',
  className,
  fieldClassName,
  ...props
}: InputProps) => (
  <FormField
    id={id}
    label={label}
    hint={hint}
    error={error}
    surface={surface}
    className={fieldClassName}
  >
    <input
      id={id}
      name={id}
      aria-invalid={Boolean(error) || undefined}
      aria-describedby={describedByIds({ id, hint, error })}
      className={cn(controlClasses(surface, Boolean(error)), className)}
      {...props}
    />
  </FormField>
);

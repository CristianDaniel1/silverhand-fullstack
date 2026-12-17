import type { ComponentPropsWithRef } from 'react';
import type { Surface } from '../../interfaces/surface.interface';
import { cn } from '../../lib/cn';
import { FormField } from './FormField';
import { controlClasses, describedByIds } from './form-control.utils';

interface TextareaProps extends ComponentPropsWithRef<'textarea'> {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  surface?: Surface;
  /** Classes of the whole field (label, control and messages), such as a grid span. */
  fieldClassName?: string;
}

export const Textarea = ({
  id,
  label,
  hint,
  error,
  surface = 'light',
  rows = 4,
  className,
  fieldClassName,
  ...props
}: TextareaProps) => (
  <FormField
    id={id}
    label={label}
    hint={hint}
    error={error}
    surface={surface}
    className={fieldClassName}
  >
    <textarea
      id={id}
      name={id}
      rows={rows}
      aria-invalid={Boolean(error) || undefined}
      aria-describedby={describedByIds({ id, hint, error })}
      className={cn(controlClasses(surface, Boolean(error)), 'resize-y', className)}
      {...props}
    />
  </FormField>
);

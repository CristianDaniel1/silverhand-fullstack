import type { ComponentPropsWithRef } from 'react';
import type { Surface } from '../../interfaces/surface.interface';
import { cn } from '../../lib/cn';
import { FormField } from './FormField';
import { controlClasses, describedByIds } from './form-control.utils';
import type { SelectOption } from './interfaces/select-option.interface';

interface SelectProps extends ComponentPropsWithRef<'select'> {
  id: string;
  label: string;
  options: SelectOption[];
  /** First, empty option such as "Escolha uma categoria". */
  placeholder?: string;
  hint?: string;
  error?: string;
  surface?: Surface;
  /** Classes of the whole field (label, control and messages), such as a grid span. */
  fieldClassName?: string;
}

export const Select = ({
  id,
  label,
  options,
  placeholder,
  hint,
  error,
  surface = 'light',
  className,
  fieldClassName,
  ...props
}: SelectProps) => (
  <FormField
    id={id}
    label={label}
    hint={hint}
    error={error}
    surface={surface}
    className={fieldClassName}
  >
    <select
      id={id}
      name={id}
      aria-invalid={Boolean(error) || undefined}
      aria-describedby={describedByIds({ id, hint, error })}
      className={cn(controlClasses(surface, Boolean(error)), 'appearance-auto', className)}
      {...props}
    >
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </FormField>
);

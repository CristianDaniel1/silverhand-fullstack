import type { ReactNode } from 'react';
import type { Surface } from '../../interfaces/surface.interface';
import { cn } from '../../lib/cn';

interface FormFieldProps {
  id: string;
  label: string;
  /** Short help below the control. */
  hint?: string;
  error?: string;
  surface?: Surface;
  className?: string;
  children: ReactNode;
}

/** Label, control, hint and error message of a form field. */
export const FormField = ({
  id,
  label,
  hint,
  error,
  surface = 'light',
  className,
  children,
}: FormFieldProps) => {
  const isDark = surface === 'dark';

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label
        htmlFor={id}
        className={cn('text-sm font-semibold', isDark ? 'text-bone' : 'text-ink')}
      >
        {label}
      </label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className={cn('text-sm', isDark ? 'text-chrome' : 'text-smoke')}>
          {hint}
        </p>
      )}
      {error && (
        <p
          id={`${id}-error`}
          className={cn('text-sm font-medium', isDark ? 'text-danger-bright' : 'text-danger')}
        >
          {error}
        </p>
      )}
    </div>
  );
};

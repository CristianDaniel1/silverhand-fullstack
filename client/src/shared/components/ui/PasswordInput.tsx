import { useState, type ComponentPropsWithRef } from 'react';
import type { Surface } from '../../interfaces/surface.interface';
import { cn } from '../../lib/cn';
import { EyeIcon } from '../icons/EyeIcon';
import { EyeSlashIcon } from '../icons/EyeSlashIcon';
import { FormField } from './FormField';
import { controlClasses, describedByIds } from './form-control.utils';

interface PasswordInputProps extends Omit<ComponentPropsWithRef<'input'>, 'type'> {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  surface?: Surface;
}

export const PasswordInput = ({
  id,
  label,
  hint,
  error,
  surface = 'light',
  className,
  ...props
}: PasswordInputProps) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <FormField id={id} label={label} hint={hint} error={error} surface={surface}>
      <div className="relative">
        <input
          id={id}
          name={id}
          type={isVisible ? 'text' : 'password'}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedByIds({ id, hint, error })}
          className={cn(controlClasses(surface, Boolean(error)), 'pr-12', className)}
          {...props}
        />
        <button
          type="button"
          aria-controls={id}
          aria-label={isVisible ? 'Ocultar senha' : 'Mostrar senha'}
          onClick={() => setIsVisible((wasVisible) => !wasVisible)}
          className={cn(
            'absolute inset-y-1 right-1 flex items-center rounded-control px-2.5',
            'focus-visible:outline-2 focus-visible:outline-ember',
            surface === 'dark' ? 'text-chrome hover:text-bone' : 'text-smoke hover:text-ink',
          )}
        >
          {isVisible ? <EyeSlashIcon className="size-5" /> : <EyeIcon className="size-5" />}
        </button>
      </div>
    </FormField>
  );
};

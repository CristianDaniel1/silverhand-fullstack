import type { ComponentPropsWithRef } from 'react';
import { cn } from '../../lib/cn';

interface CheckboxProps extends Omit<ComponentPropsWithRef<'input'>, 'type'> {
  id: string;
  label: string;
  hint?: string;
}

/** Native checkbox with its label beside it and an optional hint below. */
export const Checkbox = ({ id, label, hint, className, ...props }: CheckboxProps) => (
  <div className={cn('flex flex-col gap-1', className)}>
    <div className="flex items-center gap-3">
      <input
        id={id}
        name={id}
        type="checkbox"
        aria-describedby={hint ? `${id}-hint` : undefined}
        className="size-5 accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember"
        {...props}
      />
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
      </label>
    </div>
    {hint && (
      <p id={`${id}-hint`} className="pl-8 text-sm text-smoke">
        {hint}
      </p>
    )}
  </div>
);

import type { ReactNode } from 'react';
import type { UseFormRegisterReturn } from 'react-hook-form';
import { cn } from '@/shared/lib/cn';
import type { PaymentMethod } from '../../interfaces/order.interface';

interface PaymentMethodOptionProps {
  value: PaymentMethod;
  isSelected: boolean;
  title: string;
  description: string;
  icon: ReactNode;
  field: UseFormRegisterReturn;
}

/** A payment method as a large radio card. */
export const PaymentMethodOption = ({
  value,
  isSelected,
  title,
  description,
  icon,
  field,
}: PaymentMethodOptionProps) => (
  <label
    className={cn(
      'flex cursor-pointer items-start gap-3 rounded-control border-2 p-4 transition-colors',
      'has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ember',
      isSelected ? 'border-ink bg-paper-muted' : 'border-line hover:border-smoke',
    )}
  >
    <input type="radio" value={value} className="mt-1 size-4 accent-ember-deep" {...field} />
    <span aria-hidden="true" className="text-ink">
      {icon}
    </span>
    <span className="flex flex-col">
      <span className="font-semibold text-ink">{title}</span>
      <span className="text-sm text-smoke">{description}</span>
    </span>
  </label>
);

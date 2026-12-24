import { cn } from '@/shared/lib/cn';
import type { CheckoutStepId } from '../../interfaces/checkout.interface';
import { CHECKOUT_STEPS } from '../../data/checkout-steps.data';

interface CheckoutStepperProps {
  currentStep: CheckoutStepId;
}

/** Numbered steps of the checkout; the current one is marked for screen readers. */
export const CheckoutStepper = ({ currentStep }: CheckoutStepperProps) => {
  const currentIndex = CHECKOUT_STEPS.findIndex((step) => step.id === currentStep);

  return (
    <nav aria-label="Etapas do checkout">
      <ol className="flex items-center gap-1 min-[375px]:gap-2 sm:gap-4">
        {CHECKOUT_STEPS.map((step, index) => {
          const isCurrent = index === currentIndex;
          const isDone = index < currentIndex;

          return (
            <li key={step.id} className="flex flex-1 items-center gap-2 sm:gap-3">
              <span
                aria-current={isCurrent ? 'step' : undefined}
                className={cn(
                  'flex items-center gap-2 text-xs font-semibold min-[375px]:text-sm sm:text-base',
                  isCurrent ? 'text-ink' : 'text-smoke',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'flex size-8 shrink-0 items-center justify-center rounded-full border-2 font-display',
                    isCurrent && 'border-ember-deep bg-ember-deep text-paper',
                    isDone && 'border-ink bg-ink text-paper',
                    !isCurrent && !isDone && 'border-line',
                  )}
                >
                  {isDone ? '✓' : index + 1}
                </span>
                {step.label}
                {isDone && <span className="sr-only"> (concluída)</span>}
              </span>
              {index < CHECKOUT_STEPS.length - 1 && (
                <span aria-hidden="true" className="hidden h-px flex-1 bg-line min-[375px]:block" />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

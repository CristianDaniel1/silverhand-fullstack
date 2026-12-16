import { MinusIcon } from '../icons/MinusIcon';
import { PlusIcon } from '../icons/PlusIcon';
import { cn } from '../../lib/cn';
import { STEP_BUTTON_CLASSES } from './styles/quantity-stepper.styles';

interface QuantityStepperProps {
  quantity: number;
  /** Name of the product, read by screen readers ("Quantidade de Guitarra X"). */
  itemName: string;
  onIncrease: () => void;
  onDecrease: () => void;
  /** Highest quantity allowed, such as the stock. */
  max?: number;
  /** The decrease button stays enabled at 1 when it removes the item. */
  canDecreaseAtMinimum?: boolean;
  isDisabled?: boolean;
  className?: string;
}

/** "− 2 +" control. The quantity is announced politely when it changes. */
export const QuantityStepper = ({
  quantity,
  itemName,
  onIncrease,
  onDecrease,
  max,
  canDecreaseAtMinimum = false,
  isDisabled = false,
  className,
}: QuantityStepperProps) => {
  const isAtMaximum = max !== undefined && quantity >= max;
  const isAtMinimum = quantity <= 1 && !canDecreaseAtMinimum;

  return (
    <div
      role="group"
      aria-label={`Quantidade de ${itemName}`}
      className={cn('inline-flex items-center rounded-control border border-line', className)}
    >
      <button
        type="button"
        aria-label="Diminuir quantidade"
        onClick={onDecrease}
        disabled={isDisabled || isAtMinimum}
        className={STEP_BUTTON_CLASSES}
      >
        <MinusIcon className="size-4" />
      </button>
      <output aria-live="polite" className="w-9 text-center font-semibold text-ink tabular-nums">
        {quantity}
      </output>
      <button
        type="button"
        aria-label="Aumentar quantidade"
        onClick={onIncrease}
        disabled={isDisabled || isAtMaximum}
        className={STEP_BUTTON_CLASSES}
      >
        <PlusIcon className="size-4" />
      </button>
    </div>
  );
};

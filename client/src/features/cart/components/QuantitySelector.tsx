import { MinusIcon } from '@/shared/components/icons/MinusIcon';
import { PlusIcon } from '@/shared/components/icons/PlusIcon';
import { Spinner } from '@/shared/components/legacy-ui/Spinner';

interface QuantitySelectorProps {
  quantity: number;
  isUpdating: boolean;
  onIncrease: () => void;
  onDecrease: () => void;
}

export const QuantitySelector = ({
  quantity,
  isUpdating,
  onIncrease,
  onDecrease,
}: QuantitySelectorProps) => (
  <div className="flex items-center justify-start">
    <div className="grid grid-cols-3 items-center gap-3 rounded-md border border-secundary/20 p-2 text-primary sm:gap-5">
      <button
        type="button"
        aria-label="Diminuir quantidade"
        onClick={onDecrease}
        disabled={isUpdating}
        className="duration-200 hover:text-secundary"
      >
        <MinusIcon />
      </button>
      <div className="text-center font-medium" aria-live="polite">
        {isUpdating ? (
          <div className="flex justify-center">
            <Spinner className="size-4" />
          </div>
        ) : (
          quantity
        )}
      </div>
      <button
        type="button"
        aria-label="Aumentar quantidade"
        onClick={onIncrease}
        disabled={isUpdating}
        className="duration-200 hover:text-secundary"
      >
        <PlusIcon />
      </button>
    </div>
  </div>
);

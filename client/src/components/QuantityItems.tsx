import { MinusIcon } from './icons/MinusIcon.tsx';
import { PlusIcon } from './icons/PlusIcon.tsx';
import { Spinner } from './ui/Spinner.tsx';

interface QuantityProps {
  isUpdating: boolean;
  currentQuant: number;
  onIncrease: () => void;
  onDecrease: () => void;
}

export const Quantity = ({ isUpdating, currentQuant, onIncrease, onDecrease }: QuantityProps) => (
  <div className="flex items-center justify-start">
    <div className="grid grid-cols-3 items-center gap-3 rounded-md border border-secundary/20 p-2 text-primary sm:gap-5">
      <button
        onClick={onDecrease}
        disabled={isUpdating}
        className="duration-200 hover:text-secundary"
      >
        <MinusIcon />
      </button>
      <div className="text-center font-medium">
        {isUpdating ? (
          <div className="flex justify-center">
            <Spinner className="size-4" />
          </div>
        ) : (
          currentQuant
        )}
      </div>
      <button
        onClick={onIncrease}
        disabled={isUpdating}
        className="duration-200 hover:text-secundary"
      >
        <PlusIcon />
      </button>
    </div>
  </div>
);

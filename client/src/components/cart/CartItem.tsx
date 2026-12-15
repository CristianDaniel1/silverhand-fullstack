import { useDeleteItem } from '../../hooks/mutations/useDeleteItem.ts';
import { useUpdateCartItem } from '../../hooks/mutations/useUpdateCartItem.ts';
import type { CartItemProps } from '../../types';
import { currencyFormatter } from '../../utils/formatting.ts';
import { TrashIcon } from '../icons/TrashIcon.tsx';
import { Quantity } from '../QuantityItems.tsx';
import { Spinner } from '../ui/Spinner.tsx';

interface CustomItemProps extends CartItemProps {
  mini?: boolean;
}

export const CartItem = ({
  quantity,
  instrument,
  itemTotal,
  id,
  mini = false,
}: CustomItemProps) => {
  const { mutate, isPending } = useUpdateCartItem();
  const { mutate: mutateDelete, isPending: isDeleting } = useDeleteItem();

  function handleDecrease() {
    // The API keeps quantities at 1 or more: going below removes the item.
    if (quantity <= 1) {
      mutateDelete({ id });
      return;
    }
    mutate({ id, quantity: quantity - 1 });
  }

  function handleIncrease() {
    mutate({ id, quantity: quantity + 1 });
  }

  function handleDelete() {
    mutateDelete({ id });
  }

  return (
    <li className="grid grid-cols-3 overflow-clip rounded-lg border-b border-b-secundary/20 py-6">
      <div className={`flex items-center justify-center ${mini ? 'h-32' : 'row-span-2 h-full'}`}>
        <img
          src={instrument.image ?? undefined}
          alt={instrument.name}
          className="aspect-square h-full w-full object-contain"
        />
      </div>
      <div>
        <h3 className="mb-3 line-clamp-2 pt-4 font-merry text-sm leading-snug font-light tracking-wide sm:text-base">
          {instrument.name}
        </h3>
      </div>
      <div className="row-span-2 padding-x pt-4 text-sm font-semibold text-secundary sm:text-base">
        <div className="flex justify-end pb-2">{currencyFormatter(itemTotal)}</div>
        <div className="grid place-items-end gap-4 text-end text-xs font-normal text-secundary/70">
          <div>
            {quantity} x {currencyFormatter(instrument.price)}
          </div>
          {!mini && (
            <button disabled={isDeleting} onClick={handleDelete} className="block">
              {isDeleting ? <Spinner className="size-4" /> : <TrashIcon />}
            </button>
          )}
        </div>
      </div>
      {!mini && (
        <Quantity
          isUpdating={isPending}
          currentQuant={quantity}
          onDecrease={handleDecrease}
          onIncrease={handleIncrease}
        />
      )}
    </li>
  );
};

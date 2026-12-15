import { TrashIcon } from '@/shared/components/icons/TrashIcon';
import { Spinner } from '@/shared/components/legacy-ui/Spinner';
import { cn } from '@/shared/lib/cn';
import { formatCurrency } from '@/shared/utils/format.utils';
import { useDeleteCartItem } from '../hooks/mutations/useDeleteCartItem';
import { useUpdateCartItem } from '../hooks/mutations/useUpdateCartItem';
import type { CartItem as CartItemData } from '../interfaces/cart.interface';
import { QuantitySelector } from './QuantitySelector';

interface CartItemProps {
  cartItem: CartItemData;
  /** Read-only version (checkout summary): no quantity controls or remove button. */
  isCompact?: boolean;
}

export const CartItem = ({ cartItem, isCompact = false }: CartItemProps) => {
  const { id, quantity, instrument, lineTotal } = cartItem;
  const { mutate: updateQuantity, isPending: isUpdating } = useUpdateCartItem();
  const { mutate: deleteItem, isPending: isDeleting } = useDeleteCartItem();

  const handleDecrease = () => {
    // The API keeps quantities at 1 or more: going below removes the item.
    if (quantity <= 1) {
      deleteItem(id);
      return;
    }
    updateQuantity({ id, quantity: quantity - 1 });
  };

  return (
    <li className="grid grid-cols-3 overflow-clip rounded-lg border-b border-b-secundary/20 py-6">
      <div
        className={cn('flex items-center justify-center', isCompact ? 'h-32' : 'row-span-2 h-full')}
      >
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
        <div className="flex justify-end pb-2">{formatCurrency(lineTotal)}</div>
        <div className="grid place-items-end gap-4 text-end text-xs font-normal text-secundary/70">
          <div>
            {quantity} x {formatCurrency(instrument.price)}
          </div>
          {!isCompact && (
            <button
              type="button"
              aria-label={`Remover ${instrument.name} do carrinho`}
              disabled={isDeleting}
              onClick={() => deleteItem(id)}
              className="block"
            >
              {isDeleting ? <Spinner className="size-4" /> : <TrashIcon />}
            </button>
          )}
        </div>
      </div>
      {!isCompact && (
        <QuantitySelector
          quantity={quantity}
          isUpdating={isUpdating}
          onDecrease={handleDecrease}
          onIncrease={() => updateQuantity({ id, quantity: quantity + 1 })}
        />
      )}
    </li>
  );
};

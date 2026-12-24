import { Link } from 'react-router';
import { TrashIcon } from '@/shared/components/icons/TrashIcon';
import { QuantityStepper } from '@/shared/components/ui/QuantityStepper';
import { instrumentRoute } from '@/shared/constants/routes.constants';
import { cn } from '@/shared/lib/cn';
import { formatCurrency } from '@/shared/utils/format.utils';
import { useDeleteCartItem } from '../hooks/mutations/useDeleteCartItem';
import { useUpdateCartItem } from '../hooks/mutations/useUpdateCartItem';
import type { CartItem } from '../interfaces/cart.interface';

interface CartLineProps {
  cartItem: CartItem;
  /** Read-only version (checkout summary): no quantity controls or remove button. */
  isReadOnly?: boolean;
  /** Runs when the product link is followed, such as closing the drawer. */
  onNavigate?: () => void;
}

export const CartLine = ({ cartItem, isReadOnly = false, onNavigate }: CartLineProps) => {
  const { id, quantity, instrument, lineTotal } = cartItem;
  const { mutate: updateQuantity } = useUpdateCartItem();
  const { mutate: deleteItem } = useDeleteCartItem();
  const isAtStockLimit = quantity >= instrument.stock;
  const productPath = instrumentRoute(instrument.slug);

  const handleDecrease = () => {
    // The API keeps quantities at 1 or more: going below removes the item.
    if (quantity <= 1) {
      deleteItem(id);
      return;
    }
    updateQuantity({ id, quantity: quantity - 1 });
  };

  return (
    <li
      className={cn(
        'grid gap-x-4 gap-y-2 border-b border-line py-4',
        isReadOnly ? 'grid-cols-[4.5rem_1fr_auto]' : 'grid-cols-[7rem_1fr_auto]',
      )}
    >
      {/* Decorative duplicate of the name link below, so it stays out of the tab order. */}
      <Link
        to={productPath}
        onClick={onNavigate}
        tabIndex={-1}
        aria-hidden="true"
        className="group row-span-2 self-center overflow-hidden rounded-sm border border-line bg-paper"
      >
        <img
          src={instrument.image ?? undefined}
          alt=""
          width={112}
          height={112}
          className={cn(
            'object-cover transition-transform duration-300 group-hover:scale-110',
            isReadOnly ? 'size-18' : 'size-28',
          )}
        />
      </Link>
      <div className="min-w-0">
        <p className="text-xs font-semibold tracking-widest text-smoke uppercase">
          {instrument.brand}
        </p>
        <Link
          to={productPath}
          onClick={onNavigate}
          className="line-clamp-2 text-ink hover:text-ember-deep"
        >
          {instrument.name}
        </Link>
        <p className="text-sm text-smoke">
          {quantity} × {formatCurrency(instrument.price)}
        </p>
      </div>
      <p className="text-right font-semibold text-ink tabular-nums">{formatCurrency(lineTotal)}</p>
      {!isReadOnly && (
        <div className="col-span-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-col gap-1">
            <QuantityStepper
              quantity={quantity}
              itemName={instrument.name}
              max={instrument.stock}
              canDecreaseAtMinimum
              onDecrease={handleDecrease}
              onIncrease={() => updateQuantity({ id, quantity: quantity + 1 })}
            />
            {isAtStockLimit && (
              <p className="text-xs text-warning">
                {instrument.stock === 1 ? 'Só temos 1 unidade' : `Só temos ${instrument.stock}`}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => deleteItem(id)}
            className="inline-flex items-center gap-1 rounded-control px-2 py-1 text-sm text-smoke hover:text-danger focus-visible:outline-2 focus-visible:outline-ember"
          >
            <TrashIcon className="size-4" />
            Remover<span className="sr-only"> {instrument.name}</span>
          </button>
        </div>
      )}
    </li>
  );
};

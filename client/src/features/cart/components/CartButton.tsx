import { CartIcon } from '@/shared/components/icons/CartIcon';
import { useCart } from '../hooks/queries/useCart';
import { useCartDrawerStore } from '../store/cart-drawer.store';

interface CartButtonProps {
  isSignedIn: boolean;
}

/** Header button that opens the cart drawer, with the number of units. */
export const CartButton = ({ isSignedIn }: CartButtonProps) => {
  const { data: cart } = useCart(isSignedIn);
  const open = useCartDrawerStore((state) => state.open);
  const totalItems = cart?.totalItems ?? 0;
  const label = totalItems ? `Abrir carrinho, ${totalItems} itens` : 'Abrir carrinho';

  return (
    <button
      type="button"
      aria-label={label}
      onClick={open}
      className="relative flex size-10 items-center justify-center rounded-control text-bone transition-colors hover:text-ember focus-visible:outline-2 focus-visible:outline-ember"
    >
      <CartIcon />
      {totalItems > 0 && (
        <span
          aria-hidden="true"
          className="absolute top-0.5 right-0.5 flex min-w-5 items-center justify-center rounded-full bg-ember px-1 text-xs font-bold text-ink"
        >
          {totalItems}
        </span>
      )}
    </button>
  );
};

import { CartIcon } from '@/shared/components/icons/CartIcon';
import { useCart } from '../hooks/queries/useCart';
import { useCartDrawerStore } from '../store/cart-drawer.store';

interface CartButtonProps {
  /** Runs after the drawer toggles, such as closing the mobile menu. */
  onToggle?: () => void;
}

export const CartButton = ({ onToggle }: CartButtonProps) => {
  const { data: cart } = useCart();
  const toggle = useCartDrawerStore((state) => state.toggle);
  const totalItems = cart?.totalItems ?? 0;

  const handleToggleCart = () => {
    toggle();
    onToggle?.();
  };

  return (
    <button
      type="button"
      className="relative flex items-center gap-2 duration-200 hover:text-primary"
      aria-label="abrir carrinho de compras"
      onClick={handleToggleCart}
    >
      <CartIcon />
      <span className="hidden font-semibold tracking-wider lg:block">Carrinho</span>
      {totalItems > 0 && (
        <span className="absolute -bottom-1/2 -left-2 flex size-6 items-center justify-center rounded-full border-2 border-neutral-900 bg-primary text-sm font-bold text-neutral-900">
          {totalItems}
        </span>
      )}
    </button>
  );
};

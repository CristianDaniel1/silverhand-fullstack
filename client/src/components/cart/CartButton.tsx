import { useCart } from '../../hooks/queries/useCart.ts';
import { useCartStore } from '../../store/cartStore';
import { enhanceCart } from '../../utils/priceCalculator.ts';
import { CartIcon } from '../icons/CartIcon.tsx';

interface CartButtonProps {
  isVisible: boolean;
  onCloseBar: (visible: boolean) => void;
}

export const CartButton = ({ isVisible, onCloseBar }: CartButtonProps) => {
  const { data: cartitems } = useCart();
  const toggleShowCart = useCartStore((state) => state.toggleShowCart);

  function handleToggleCart() {
    toggleShowCart();

    if (isVisible) onCloseBar(false);
  }

  return (
    <button
      className="relative flex items-center gap-2 duration-200 hover:text-primary"
      aria-label="abrir carrinho de compras"
      onClick={handleToggleCart}
    >
      <CartIcon />
      <span className="hidden font-semibold tracking-wider lg:block">Carrinho</span>
      {cartitems?.items?.length ? (
        <span className="absolute -bottom-1/2 -left-2 flex size-6 items-center justify-center rounded-full border-2 border-neutral-900 bg-primary text-sm font-bold text-neutral-900">
          {enhanceCart(cartitems).totalItems}
        </span>
      ) : (
        ''
      )}
    </button>
  );
};

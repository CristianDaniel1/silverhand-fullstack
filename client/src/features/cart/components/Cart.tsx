import { Link } from 'react-router';
import { TrashIcon } from '@/shared/components/icons/TrashIcon';
import { cn } from '@/shared/lib/cn';
import { formatCurrency } from '@/shared/utils/format.utils';
import { useCart } from '../hooks/queries/useCart';
import { useClearCart } from '../hooks/mutations/useClearCart';
import { useCartDrawerStore } from '../store/cart-drawer.store';
import { Backdrop } from './Backdrop';
import { CartHeader } from './CartHeader';
import { CartItem } from './CartItem';
import { CartList } from './CartList';
import { EmptyCart } from './EmptyCart';
import { CHECKOUT_LINK_CLASSES } from '../styles/cart.styles';

interface CartProps {
  /** Visitors see an invitation to sign in instead of items. */
  isGuest: boolean;
}

/** Cart drawer opened from the header. */
export const Cart = ({ isGuest }: CartProps) => {
  const isOpen = useCartDrawerStore((state) => state.isOpen);
  const close = useCartDrawerStore((state) => state.close);
  const { data: cart } = useCart();
  const { mutate: clearCart, isPending: isClearing } = useClearCart();

  const cartItems = cart?.items ?? [];

  return (
    <>
      <Backdrop onClose={close} isOpen={isOpen} />
      <section
        aria-label="Carrinho de compras"
        className={cn(
          'cart fixed top-0 right-0 z-60 h-screen w-full overflow-hidden bg-white px-4 md:w-136 md:px-5 lg:px-10',
          isOpen ? 'open-cart' : 'hide-cart hidden',
        )}
      >
        <CartHeader totalItems={cart?.totalItems ?? 0} onClose={close} />
        {cart && cartItems.length > 0 && (
          <>
            <CartList>
              {cartItems.map((cartItem) => (
                <CartItem key={cartItem.id} cartItem={cartItem} />
              ))}
              {isClearing && (
                <div className="flex justify-center py-8">
                  <span className="loader"></span>
                </div>
              )}
            </CartList>
            <div className="relative">
              <div className="flex items-center justify-between pb-4">
                <p className="text-lg font-medium tracking-wide">
                  Total a pagar:{' '}
                  <span className="text-amber-700">{formatCurrency(cart.subtotal)}</span>
                </p>
                <button
                  type="button"
                  className="flex items-center gap-2 rounded-sm border-2 border-secundary/40 p-2 font-semibold text-secundary/60 duration-300 hover:border-secundary hover:text-secundary"
                  onClick={() => clearCart()}
                  disabled={isClearing}
                >
                  <TrashIcon /> {isClearing ? 'Excluindo...' : 'Excluir'}
                </button>
              </div>
              {isClearing ? (
                <span className={CHECKOUT_LINK_CLASSES}>Realizar Pedido!</span>
              ) : (
                <Link to="/fazer-pedido" onClick={close} className={CHECKOUT_LINK_CLASSES}>
                  Realizar Pedido!
                </Link>
              )}
            </div>
          </>
        )}
        {!cartItems.length && <EmptyCart isGuest={isGuest} onClose={close} />}
      </section>
    </>
  );
};

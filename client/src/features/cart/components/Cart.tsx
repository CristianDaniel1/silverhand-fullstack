import { TrashIcon } from '@/shared/components/icons/TrashIcon';
import { Spinner } from '@/shared/components/ui/Spinner';
import { Sheet } from '@/shared/components/ui/Sheet';
import { Skeleton } from '@/shared/components/ui/Skeleton';
import { ROUTES } from '@/shared/constants/routes.constants';
import { formatCurrency } from '@/shared/utils/format.utils';
import { useCart } from '../hooks/queries/useCart';
import { useClearCart } from '../hooks/mutations/useClearCart';
import { useCartDrawerStore } from '../store/cart-drawer.store';
import { ButtonLink } from '@/shared/components/ui/ButtonLink';
import { CartLine } from './CartLine';
import { EmptyCart } from './EmptyCart';

interface CartProps {
  isSignedIn: boolean;
  /** Visitors see an invitation to sign in. False, like `isSignedIn`, until the session loads. */
  isGuest: boolean;
}

/** Cart drawer opened from the header (a modal side panel). */
export const Cart = ({ isSignedIn, isGuest }: CartProps) => {
  const isOpen = useCartDrawerStore((state) => state.isOpen);
  const close = useCartDrawerStore((state) => state.close);
  const { data: cart, isPending } = useCart(isSignedIn);
  const { mutate: clearCart, isPending: isClearing } = useClearCart();

  const cartItems = cart?.items ?? [];
  const isLoading = isPending && !isGuest;
  const title = cart?.totalItems ? `Carrinho (${cart.totalItems})` : 'Carrinho';

  return (
    <Sheet isOpen={isOpen} onClose={close} title={title}>
      {isLoading && (
        <div className="flex flex-col gap-4" aria-label="Carregando o carrinho">
          <Skeleton className="h-20" />
          <Skeleton className="h-20" />
        </div>
      )}
      {!isLoading && !cartItems.length && <EmptyCart isGuest={isGuest} onNavigate={close} />}
      {cart && cartItems.length > 0 && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-line pb-3 text-sm">
            <span className="text-smoke">
              {cart.totalItems === 1 ? '1 item' : `${cart.totalItems} itens`}
            </span>
            <button
              type="button"
              disabled={isClearing}
              onClick={() => clearCart()}
              className="inline-flex items-center gap-1.5 rounded-control px-2 py-1 font-semibold text-smoke transition-colors hover:text-danger focus-visible:outline-2 focus-visible:outline-ember disabled:opacity-50"
            >
              {isClearing ? (
                <Spinner label="Esvaziando" className="size-4" />
              ) : (
                <TrashIcon className="size-4" />
              )}
              Esvaziar carrinho
            </button>
          </div>
          <ul className="flex-1">
            {cartItems.map((cartItem) => (
              <CartLine key={cartItem.id} cartItem={cartItem} onNavigate={close} />
            ))}
          </ul>
          <footer className="sticky bottom-0 flex flex-col gap-4 border-t border-line bg-paper pt-4">
            <div className="flex items-baseline justify-between">
              <span className="text-lg font-semibold text-ink">Subtotal</span>
              <span className="text-2xl font-semibold text-gold tabular-nums">
                {formatCurrency(cart.subtotal)}
              </span>
            </div>
            <p className="-mt-2 text-sm text-smoke">
              Frete e desconto do Pix calculados no checkout.
            </p>
            <ButtonLink to={ROUTES.checkout} onClick={close} size="lg">
              Finalizar compra
            </ButtonLink>
          </footer>
        </div>
      )}
    </Sheet>
  );
};

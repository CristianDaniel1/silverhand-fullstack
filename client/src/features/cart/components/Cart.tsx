import { Button } from '@/shared/components/ui/Button';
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
  /** Visitors see an invitation to sign in instead of items. */
  isGuest: boolean;
}

/** Cart drawer opened from the header (a modal side panel). */
export const Cart = ({ isGuest }: CartProps) => {
  const isOpen = useCartDrawerStore((state) => state.isOpen);
  const close = useCartDrawerStore((state) => state.close);
  const { data: cart, isPending } = useCart();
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
          <ul className="flex-1">
            {cartItems.map((cartItem) => (
              <CartLine key={cartItem.id} cartItem={cartItem} onNavigate={close} />
            ))}
          </ul>
          <footer className="sticky bottom-0 flex flex-col gap-4 border-t border-line bg-paper pt-4">
            <div className="flex items-baseline justify-between">
              <span className="text-smoke">Subtotal</span>
              <span className="font-display text-2xl font-bold text-ink tabular-nums">
                {formatCurrency(cart.subtotal)}
              </span>
            </div>
            <p className="text-sm text-smoke">Frete e desconto do Pix calculados no checkout.</p>
            <ButtonLink to={ROUTES.checkout} onClick={close}>
              Finalizar compra
            </ButtonLink>
            <Button
              variant="ghost"
              size="sm"
              isLoading={isClearing}
              onClick={() => clearCart()}
              className="self-center"
            >
              Esvaziar carrinho
            </Button>
          </footer>
        </div>
      )}
    </Sheet>
  );
};

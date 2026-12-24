import { useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/features/auth';
import { cartKeys, CartLine, useCart } from '@/features/cart';
import { CheckoutFlow } from '@/features/orders/checkout';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { ErrorState } from '@/shared/components/ui/ErrorState';
import { ButtonLink } from '@/shared/components/ui/ButtonLink';
import { Skeleton } from '@/shared/components/ui/Skeleton';
import { PrivatePageMeta } from '@/shared/components/seo/PrivatePageMeta';
import { ROUTES } from '@/shared/constants/routes.constants';
import { useJohnnyLine } from '@/shared/hooks/useJohnnyLine';

/** Checkout: the route loader guarantees a signed-in user. */
export const CheckoutPage = () => {
  const queryClient = useQueryClient();
  const { userAuth, isError: hasSessionError, refetch: refetchSession } = useAuth();
  const { data: cart, isPending, isError, refetch } = useCart(Boolean(userAuth));
  const emptyCartLine = useJohnnyLine('emptyCart');

  const cartItems = cart?.items ?? [];
  const cartSignature = cartItems
    .map((cartItem) => `${cartItem.id}:${cartItem.quantity}`)
    .join(',');

  const refreshEmptiedCart = () => queryClient.invalidateQueries({ queryKey: cartKeys.all });

  const renderContent = () => {
    if (hasSessionError && !userAuth) {
      return (
        <ErrorState
          description="Não foi possível carregar sua conta."
          onRetry={() => void refetchSession()}
        />
      );
    }
    if (isPending || !userAuth) return <Skeleton className="h-96" />;
    if (isError) {
      return (
        <ErrorState
          description="Não foi possível carregar o carrinho."
          onRetry={() => void refetch()}
        />
      );
    }
    if (!cartItems.length) {
      return (
        <EmptyState
          title="Seu carrinho está vazio"
          description="Adicione um instrumento para finalizar a compra."
          johnnyLine={emptyCartLine}
          action={<ButtonLink to={ROUTES.catalog}>Ver instrumentos</ButtonLink>}
        />
      );
    }

    return (
      <CheckoutFlow
        user={userAuth}
        cartSignature={cartSignature}
        items={
          <ul>
            {cartItems.map((cartItem) => (
              <CartLine key={cartItem.id} cartItem={cartItem} isReadOnly />
            ))}
          </ul>
        }
        onOrderPlaced={refreshEmptiedCart}
      />
    );
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <PrivatePageMeta title="Finalizar compra" />
      <h1 className="mb-8 font-display text-display text-ink">Finalizar compra</h1>
      {renderContent()}
    </main>
  );
};

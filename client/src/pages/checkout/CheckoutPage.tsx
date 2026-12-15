import { useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/features/auth';
import { cartKeys, CartItem, useCart } from '@/features/cart';
import {
  DestinationInfo,
  OrderSummary,
  PaymentPicker,
  useCreateOrder,
  useOrderQuote,
} from '@/features/orders';
import { ErrorMessage } from '@/shared/components/legacy-ui/ErrorMessage';
import { Spinner } from '@/shared/components/legacy-ui/Spinner';
import { firstName } from '@/shared/utils/string.utils';

/** Checkout: shipping data, cart items, the API's quote and the payment choice. */
export const CheckoutPage = () => {
  const queryClient = useQueryClient();
  const { userAuth, isError: isGuest } = useAuth();
  const { data: cart, isPending: isLoadingCart, isError: isCartError } = useCart();
  const {
    mutate: createOrder,
    isPending: isPlacingOrder,
    isSuccess,
  } = useCreateOrder({
    // The API empties the cart with the order: refresh it.
    onOrderPlaced: () => queryClient.invalidateQueries({ queryKey: cartKeys.all }),
  });

  const cartItems = cart?.items ?? [];
  const { data: quote } = useOrderQuote({
    zipCode: userAuth?.zipCode,
    paymentMethod: 'PIX',
    cartSignature: cartItems.map((cartItem) => `${cartItem.id}:${cartItem.quantity}`).join(','),
  });

  if (!isSuccess && (isCartError || !cartItems.length)) {
    return (
      <main className="bg-slate-50 pt-8 sm:pt-12">
        <div className="max-container-3 flex min-h-screen justify-center gap-14 bg-white padding-x padding-y lg:max-container-2">
          <div>
            <ErrorMessage
              title={`Carrinho vazio, ${firstName(userAuth?.name ?? '')}!`}
              message="Não é possível continuar com o pagamento sem instrumentos"
            />
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-slate-50 pt-8 sm:pt-12">
      <div className="max-container-3 grid min-h-screen grid-cols-1 gap-14 bg-white padding-x padding-y lg:max-container-2 lg:grid-cols-5">
        <div className="order-3 lg:order-1 lg:col-span-3">
          <section className="border-b border-b-secundary/20 pb-10">
            <h1 className="border-b-2 border-b-secundary/10 pb-6 font-merry text-xl text-secundary/80">
              Finalizar compra
            </h1>
            {userAuth && (
              <div className="pt-4">
                <DestinationInfo
                  name={userAuth.name}
                  email={userAuth.email}
                  address={userAuth.address}
                  zipCode={userAuth.zipCode}
                />
              </div>
            )}
          </section>
          <section>
            <h2 className="pt-10 pb-6 text-xl font-medium">Instrumentos no carrinho</h2>
            <ul className="custom-shadow-2 grid gap-3">
              {isLoadingCart && (
                <div className="flex justify-center py-8">
                  <span className="loader"></span>
                </div>
              )}
              {cartItems.map((cartItem) => (
                <CartItem key={cartItem.id} cartItem={cartItem} isCompact />
              ))}
            </ul>
          </section>
        </div>
        <section className="order-2 lg:col-span-2">
          <h2 className="pb-6 font-merry text-xl">Resumo do pedido</h2>
          {!isGuest && cart && cart.subtotal > 0 && (
            <div className="grid gap-6">
              {quote && <OrderSummary quote={quote} />}
              {isPlacingOrder ? (
                <Spinner className="mx-0 size-12 text-primary" />
              ) : (
                <PaymentPicker onPlaceOrder={(paymentMethod) => createOrder(paymentMethod)} />
              )}
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

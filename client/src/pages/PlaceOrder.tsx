import { CartItem } from '../components/cart/CartItem.tsx';
import { DestinationInfo } from '../components/placeOrder/DestinationInfo.tsx';
import { Payment } from '../components/placeOrder/Payment.tsx';
import { Resume } from '../components/placeOrder/Resume.tsx';
import { ErrorMessage } from '../components/ui/ErrorMessage.tsx';
import { Spinner } from '../components/ui/Spinner.tsx';
import { useCreateOrder } from '../hooks/mutations/useCreateOrder.ts';
import { useAuth } from '../hooks/queries/useAuth.ts';
import { useCart } from '../hooks/queries/useCart.ts';
import { enhanceCart } from '../utils/priceCalculator.ts';
import { firstNameFormat } from '../utils/stringFormatters.ts';

const PlaceOrder = () => {
  const { mutate, isPending: isLoadingPay, isSuccess } = useCreateOrder();
  const { userAuth, isError: isErrorAuth } = useAuth();
  const { data, isPending: IsLoadingCart, isError: isErrorCart } = useCart();

  let newData;
  if (data && data.items?.length) {
    newData = enhanceCart(data);
  }

  function handleConfirmOrder() {
    mutate();
  }

  if (!isSuccess && (isErrorCart || !data?.items?.length)) {
    return (
      <main className="bg-slate-50 pt-8 sm:pt-12">
        <div className="padding-y max-container-3 lg:max-container-2 padding-x flex min-h-screen justify-center gap-14 bg-white">
          <div>
            <ErrorMessage
              title={`Carrinho vazio, ${firstNameFormat(userAuth?.name || '')}!`}
              message="Não é possível continuar com o pagamento sem instrumentos"
            />
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-slate-50 pt-8 sm:pt-12">
      <div className="padding-y max-container-3 lg:max-container-2 padding-x grid min-h-screen grid-cols-1 gap-14 bg-white lg:grid-cols-5">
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
            <h2 className="pb-6 pt-10 text-xl font-medium">Instrumentos no carrinho</h2>
            <ul className="custom-shadow-2 grid gap-3">
              {IsLoadingCart && (
                <div className="flex justify-center py-8">
                  <span className="loader"></span>
                </div>
              )}
              {newData?.items &&
                newData.items?.length > 0 &&
                newData.items.map((item) => <CartItem key={item.id} mini {...item} />)}
            </ul>
          </section>
        </div>
        <section className="order-2 lg:col-span-2">
          <h2 className="pb-6 font-merry text-xl">Resumo do pedido</h2>
          {!isErrorAuth && newData?.total && newData.total > 0 && (
            <div className="grid gap-6">
              <Resume total={newData.total} />
              {isLoadingPay ? (
                <Spinner className="mx-0 size-12 text-primary" />
              ) : (
                <Payment onPlaceOrder={handleConfirmOrder} />
              )}
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default PlaceOrder;

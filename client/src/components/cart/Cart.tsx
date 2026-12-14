import { useCartStore } from '../../store/cartStore.ts';
import { currencyFormatter } from '../../utils/formatting.ts';
import { TrashIcon } from '../icons/TrashIcon.tsx';
import { CartList } from './CartList.tsx';
import { useCart } from '../../hooks/queries/useCart.ts';
import { CartItem } from './CartItem.tsx';
import { enhanceCart } from '../../utils/priceCalculator.ts';
import { Backdrop } from './Backdrop.tsx';
import { CartHeader } from './CartHeader.tsx';
import { EmptyCart } from './EmptyCart.tsx';
import { useDeleteCart } from '../../hooks/mutations/useDeleteCart.ts';
import { Link } from 'react-router';

const linkClasses =
  'px-6 text-center border-2 py-3 rounded bg-primary border-transparent text-secundary sm:hover:bg-white sm:hover:text-primary sm:hover:border-primary sm:active:text-secundary sm:active:bg-primary active:text-primary active:bg-white active:border-primary font-bold tracking-wider duration-200 z-[1] block w-full';

export const Cart = () => {
  const isOpen = useCartStore((state) => state.isOpen);
  const hideCart = useCartStore((state) => state.hideCart);
  const { data } = useCart();
  const { mutate, isPending } = useDeleteCart();

  function handleClearCart() {
    mutate();
  }

  let newData;
  if (data && data.items?.length) {
    newData = enhanceCart(data);
  }

  return (
    <>
      <Backdrop onHideBackdrop={hideCart} isOpen={isOpen} />
      <section
        className={`${
          !isOpen ? 'hide-cart hidden' : 'open-cart'
        } cart fixed right-0 top-0 z-[60] h-screen w-full overflow-hidden bg-white px-4 md:w-[34rem] md:px-5 lg:px-10`}
      >
        <CartHeader totalItems={newData?.totalItems || 0} onCloseCart={hideCart} />
        {newData?.items && newData.items?.length > 0 && (
          <>
            <CartList>
              {newData.items.map((item) => (
                <CartItem key={item.id} {...item} />
              ))}
              {isPending && (
                <div className="flex justify-center py-8">
                  <span className="loader"></span>
                </div>
              )}
            </CartList>
            <div className="relative">
              <div className="flex items-center justify-between pb-4">
                <p className="text-lg font-medium tracking-wide">
                  Total a pagar:{' '}
                  <span className="text-amber-700">{currencyFormatter(newData.total)}</span>
                </p>
                <button
                  className="flex items-center gap-2 rounded border-2 border-secundary/40 p-2 font-semibold text-secundary/60 duration-300 hover:border-secundary hover:text-secundary"
                  onClick={handleClearCart}
                  disabled={isPending}
                >
                  <TrashIcon /> {isPending ? 'Excluindo...' : 'Excluir'}
                </button>
              </div>
              {isPending ? (
                <span className={linkClasses}>Realizar Pedido!</span>
              ) : (
                <Link to="/fazer-pedido" onClick={hideCart} className={linkClasses}>
                  Realizar Pedido!
                </Link>
              )}
            </div>
          </>
        )}
        <EmptyCart onCloseCart={hideCart} />
      </section>
    </>
  );
};

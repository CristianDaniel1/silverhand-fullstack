import { Link } from 'react-router';
import { type Instrument } from '../../types';

import { CartIcon } from '../icons/CartIcon.tsx';
import { Button } from '../ui/Button.tsx';
import { currencyFormatter } from '../../utils/formatting.ts';
import { slugify } from '../../utils/stringFormatters.ts';
import { useAddToCart } from '../../hooks/mutations/useAddToCart.ts';
import { Spinner } from '../ui/Spinner.tsx';
import { calculateOriginalPrice } from '../../utils/priceCalculator.ts';

export const ShopItem = ({ id, name, price, image }: Instrument) => {
  const { mutate, isPending } = useAddToCart();

  function handleAddToCart() {
    mutate({ instrumentId: id });
  }

  return (
    <li className="relative overflow-clip rounded-sm border border-secundary/10 pb-12">
      <Link
        to={`/instrumentos-de-cordas/${slugify(`${name}-${id}`)}`}
        className="flex h-full instrument flex-col"
      >
        <div className="aspect-square overflow-clip">
          <img
            src={image ?? undefined}
            alt={name}
            loading="lazy"
            className="aspect-square img-instrument object-cover"
          />
        </div>
        <div className="flex flex-1 flex-col justify-between px-3 py-4">
          <h3 className="line-clamp-2 text-secundary lg:text-lg">{name}</h3>
          <div className="py-4">
            <div className="text-sm text-secundary/60 line-through">
              {calculateOriginalPrice(price)}
            </div>
            <div className="text-xl font-semibold text-balance text-amber-700">
              {currencyFormatter(price)}{' '}
              <span className="hidden text-sm font-medium text-secundary/70 xs:inline-block">
                À vista
              </span>
            </div>
          </div>
        </div>
      </Link>
      <Button
        className="absolute right-3 bottom-4 left-3 flex items-center justify-center gap-2 text-sm xs:text-base"
        onClick={handleAddToCart}
        disabled={isPending}
      >
        <div className="inline-block">
          {isPending ? <Spinner className="size-4" /> : <CartIcon />}
        </div>
        Adicionar
      </Button>
    </li>
  );
};

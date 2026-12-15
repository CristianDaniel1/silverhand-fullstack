import type { ReactNode } from 'react';
import { Link } from 'react-router';
import type { Instrument } from '@/shared/interfaces/instrument.interface';
import { formatCurrency } from '@/shared/utils/format.utils';
import { formatOriginalPrice } from '../utils/price.utils';
import { instrumentPath } from '../utils/instrument-url.utils';

interface ShopItemProps {
  instrument: Instrument;
  /** Call to action at the bottom of the card, such as "add to cart" (composed by the page). */
  action?: ReactNode;
}

export const ShopItem = ({ instrument, action }: ShopItemProps) => (
  <li className="relative overflow-clip rounded-sm border border-secundary/10 pb-12">
    <Link to={instrumentPath(instrument)} className="flex h-full instrument flex-col">
      <div className="aspect-square overflow-clip">
        <img
          src={instrument.image ?? undefined}
          alt={instrument.name}
          loading="lazy"
          className="aspect-square img-instrument object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between px-3 py-4">
        <h3 className="line-clamp-2 text-secundary lg:text-lg">{instrument.name}</h3>
        <div className="py-4">
          <div className="text-sm text-secundary/60 line-through">
            {formatOriginalPrice(instrument.price)}
          </div>
          <div className="text-xl font-semibold text-balance text-amber-700">
            {formatCurrency(instrument.price)}{' '}
            <span className="hidden text-sm font-medium text-secundary/70 xs:inline-block">
              À vista
            </span>
          </div>
        </div>
      </div>
    </Link>
    {action && <div className="absolute right-3 bottom-4 left-3">{action}</div>}
  </li>
);

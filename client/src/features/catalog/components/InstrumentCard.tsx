import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { RatingStars } from '@/shared/components/ui/RatingStars';
import type { Instrument } from '@/shared/interfaces/instrument.interface';
import { instrumentPath } from '../utils/instrument-url.utils';
import { InstrumentPrice } from './InstrumentPrice';
import { StockBadge } from './StockBadge';

interface InstrumentCardProps {
  instrument: Instrument;
  /** Call to action at the bottom of the card, such as "add to cart" (composed by the page). */
  action?: ReactNode;
}

/**
 * Catalog card in the original store's style: the photo fills the square and, on hover,
 * zooms in and rises behind the text.
 */
export const InstrumentCard = ({ instrument, action }: InstrumentCardProps) => (
  <li className="group relative flex flex-col overflow-clip rounded-sm border border-ink/10 bg-paper">
    <div className="relative aspect-square overflow-clip bg-paper">
      <img
        src={instrument.image ?? undefined}
        alt=""
        loading="lazy"
        width={400}
        height={400}
        className="size-full object-cover transition duration-300 sm:group-hover:-translate-y-12 sm:group-hover:scale-125 sm:group-hover:opacity-75"
      />
      <StockBadge stock={instrument.stock} className="absolute top-3 left-3 bg-paper" />
    </div>
    <div className="flex flex-1 flex-col gap-3 px-3 pt-4 pb-4">
      <div>
        <p className="truncate text-xs font-semibold tracking-widest text-smoke uppercase">
          {instrument.brand}
        </p>
        <h3 className="mt-1 line-clamp-2 text-ink lg:text-lg">
          {/* The whole card is clickable through this link's overlay. */}
          <Link
            to={instrumentPath(instrument)}
            className="after:absolute after:inset-0 focus-visible:outline-none after:focus-visible:outline-3 after:focus-visible:outline-ember"
          >
            {instrument.name}
          </Link>
        </h3>
      </div>
      <p className="flex items-center gap-1.5 text-xs text-smoke">
        <RatingStars
          rating={instrument.rating.average}
          size="sm"
          label={instrument.rating.count ? undefined : 'Sem avaliações'}
        />
        <span>
          ({instrument.rating.count}
          <span className="sr-only">
            {' '}
            {instrument.rating.count === 1 ? 'avaliação' : 'avaliações'}
          </span>
          )
        </span>
      </p>
      <InstrumentPrice instrument={instrument} className="mt-auto pt-2" />
      {/* Above the link overlay, so the action keeps its own click. */}
      {action && <div className="relative z-10">{action}</div>}
    </div>
  </li>
);

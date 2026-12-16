import type { ReactNode } from 'react';
import { Link } from 'react-router';
import type { Instrument } from '@/shared/interfaces/instrument.interface';
import { instrumentPath } from '../utils/instrument-url.utils';
import { InstrumentPrice } from './InstrumentPrice';
import { StockBadge } from './StockBadge';

interface InstrumentCardProps {
  instrument: Instrument;
  /** Call to action at the bottom of the card, such as "add to cart" (composed by the page). */
  action?: ReactNode;
}

export const InstrumentCard = ({ instrument, action }: InstrumentCardProps) => (
  <li className="group relative flex flex-col border border-line bg-paper transition-colors hover:border-ink/40">
    <div className="relative aspect-square overflow-hidden bg-paper">
      <img
        src={instrument.image ?? undefined}
        alt=""
        loading="lazy"
        width={400}
        height={400}
        className="size-full object-contain p-4 transition-transform duration-500 ease-snappy group-hover:scale-105"
      />
      <StockBadge stock={instrument.stock} className="absolute top-3 left-3 bg-paper" />
    </div>
    <div className="flex flex-1 flex-col gap-3 border-t border-line p-4">
      <div>
        <p className="text-xs font-semibold tracking-widest text-smoke uppercase">
          {instrument.brand}
        </p>
        <h3 className="mt-1 line-clamp-2 font-semibold text-ink">
          {/* The whole card is clickable through this link's overlay. */}
          <Link
            to={instrumentPath(instrument)}
            className="after:absolute after:inset-0 focus-visible:outline-none after:focus-visible:outline-3 after:focus-visible:outline-ember"
          >
            {instrument.name}
          </Link>
        </h3>
      </div>
      <InstrumentPrice instrument={instrument} className="mt-auto" />
      {/* Above the link overlay, so the action keeps its own click. */}
      {action && <div className="relative z-10">{action}</div>}
    </div>
  </li>
);

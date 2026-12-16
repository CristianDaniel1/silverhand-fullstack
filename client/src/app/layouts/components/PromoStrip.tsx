import { formatCurrency } from '@/shared/utils/format.utils';
import { TAGLINE_SONG_URL } from '../constants/header.constants';
import {
  FREE_SHIPPING_FROM,
  MAX_INSTALLMENTS,
  PIX_DISCOUNT_PERCENT,
} from '@/shared/constants/store-policy.constants';

const playTaglineSong = () => {
  void new Audio(TAGLINE_SONG_URL).play().catch(() => {
    // Autoplay can be blocked; the song is only a joke, so there is nothing to recover.
  });
};

/** Thin strip above the header: the store's tagline and its buying conditions. */
export const PromoStrip = () => (
  <div className="border-b border-stage-raised bg-stage text-xs text-chrome">
    <div className="mx-auto flex h-8 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={playTaglineSong}
        aria-label="Let's Rock! (toca uma música)"
        className="font-display font-bold tracking-wide text-bone transition-colors hover:text-ember focus-visible:outline-2 focus-visible:outline-ember"
      >
        Let's <span className="text-ember">Rock!</span>
      </button>
      <p className="truncate">
        Frete grátis acima de {formatCurrency(FREE_SHIPPING_FROM)}
        <span aria-hidden="true"> · </span>
        <span className="hidden sm:inline">{PIX_DISCOUNT_PERCENT}% off no Pix</span>
        <span aria-hidden="true" className="hidden md:inline">
          {' '}
          ·{' '}
        </span>
        <span className="hidden md:inline">até {MAX_INSTALLMENTS}x sem juros</span>
      </p>
    </div>
  </div>
);

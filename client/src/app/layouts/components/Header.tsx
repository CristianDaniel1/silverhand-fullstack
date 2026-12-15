import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import logo from '@/assets/logo.png';
import logoWhite from '@/assets/logo-white.png';
import { LoggedMenu } from '@/features/auth';
import { CartButton, useCartDrawerStore } from '@/features/cart';
import { CloseIcon } from '@/shared/components/icons/CloseIcon';
import { HamburgerIcon } from '@/shared/components/icons/HamburgerIcon';
import { cn } from '@/shared/lib/cn';
import { TAGLINE_SONG_URL } from '../constants/header.constants';
import { Navigation } from './Navigation';

const playTaglineSong = () => {
  void new Audio(TAGLINE_SONG_URL).play().catch(() => {
    // Autoplay can be blocked; the song is only a joke, so there is nothing to recover.
  });
};

export const Header = () => {
  const { pathname } = useLocation();
  const isHomePage = pathname === '/';
  const isCheckoutPage = pathname === '/fazer-pedido';

  const isCartOpen = useCartDrawerStore((state) => state.isOpen);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const logoImage = (
    <div className="aspect-video h-full">
      <img
        src={isCheckoutPage ? logoWhite : logo}
        height={120}
        width={180}
        alt="Logo Silverhand Store"
        className="h-full object-contain"
      />
    </div>
  );

  return (
    <header
      className={cn(
        'fixed z-50 w-full overflow-x-clip',
        isCheckoutPage ? 'bg-white text-secundary/80 shadow-md' : 'bg-secundary text-slate-100',
      )}
    >
      <div className="relative max-container mx-auto my-0 flex h-[65px] items-center justify-between gap-4 padding-x font-semibold tracking-wide lg:h-24">
        {isHomePage ? (
          <a href="#" className="flex h-full items-center gap-2 pt-[4px]">
            {logoImage}
          </a>
        ) : (
          <Link to="/" className="flex h-full items-center gap-2 pt-[4px]">
            {logoImage}
          </Link>
        )}
        <div
          className="hidden font-merry text-xl font-medium sm:block sm:text-2xl"
          onClick={playTaglineSong}
        >
          Let's <span className="text-primary">{isCheckoutPage ? 'Buy' : 'Rock'}!</span>
        </div>
        <div className="flex items-center justify-center gap-2 sm:gap-4">
          <CartButton onToggle={() => setIsMenuOpen(false)} />
          <LoggedMenu />
          {isHomePage && (
            <button
              type="button"
              onClick={() => setIsMenuOpen((wasOpen) => !wasOpen)}
              aria-label="abrir e fechar menu"
              aria-expanded={isMenuOpen}
              className="z-50 flex items-center text-inherit duration-200 hover:text-primary lg:hidden"
            >
              {isMenuOpen ? <CloseIcon /> : <HamburgerIcon />}
            </button>
          )}
        </div>
      </div>
      {!isCartOpen && isHomePage && (
        <Navigation isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      )}
    </header>
  );
};

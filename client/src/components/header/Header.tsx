import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Navigation } from './Navigation.tsx';
import logo from '../../assets/logo.png';
import logoWhite from '../../assets/logo-white.png';
import { CloseIcon } from '../icons/CloseIcon.tsx';
import { HamburgerIcon } from '../icons/HamburgerIcon.tsx';
import { CartButton } from '../cart/CartButton.tsx';
import { useCartStore } from '../../store/cartStore.ts';
import { LoggedMenu } from './LoggedMenu.tsx';

const audio = new Audio('./money-for-nothing.mp3');

export const Header = () => {
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const isPlaceOrderPage = location.pathname === '/fazer-pedido';

  const isOpen = useCartStore((state) => state.isOpen);
  const [isVisible, setIsVisible] = useState(false);

  function handleToggleBar() {
    setIsVisible((prevIsVisible) => !prevIsVisible);
  }

  function handleAudio() {
    audio.play();
  }

  return (
    <header
      className={`fixed z-50 w-full overflow-x-clip ${
        isPlaceOrderPage ? 'bg-white text-secundary/80 shadow-md' : 'bg-secundary text-slate-100'
      }`}
    >
      <div className="relative max-container mx-auto my-0 flex h-[65px] items-center justify-between gap-4 padding-x font-semibold tracking-wide lg:h-24">
        {isHomePage ? (
          <a href="#" className="flex h-full items-center gap-2 pt-[4px]">
            <div className="aspect-video h-full">
              <img
                src={logo}
                height={120}
                width={180}
                alt="Logo Silverhand Store"
                className="h-full object-contain"
              />
            </div>{' '}
          </a>
        ) : (
          <Link to="/" className="flex h-full items-center gap-2 pt-[4px]">
            <div className="aspect-video h-full">
              <img
                src={isPlaceOrderPage ? logoWhite : logo}
                height={120}
                width={180}
                alt="Logo Silverhand Store"
                className="h-full object-contain"
              />
            </div>
          </Link>
        )}
        <div
          className="hidden font-merry text-xl font-medium sm:block sm:text-2xl"
          onClick={handleAudio}
        >
          Let's <span className="text-primary">{isPlaceOrderPage ? 'Buy' : 'Rock'}!</span>
        </div>
        <div className="flex items-center justify-center gap-2 sm:gap-4">
          <CartButton isVisible={isVisible} onCloseBar={handleToggleBar} />
          <LoggedMenu />
          {isHomePage && (
            <button
              onClick={handleToggleBar}
              aria-label="abrir e fechar menu"
              className="z-50 flex items-center text-inherit duration-200 hover:text-primary lg:hidden"
            >
              {isVisible ? <CloseIcon /> : <HamburgerIcon />}
            </button>
          )}
        </div>
      </div>
      {!isOpen && isHomePage && (
        <Navigation isVisible={isVisible} onCloseBar={setIsVisible} onToggleBar={handleToggleBar} />
      )}
    </header>
  );
};

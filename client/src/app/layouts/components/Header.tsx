import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AccountMenu, useAuth } from '@/features/auth';
import { CartButton } from '@/features/cart';
import { JukeboxButton } from '@/features/jukebox';
import { catalogPath, readCatalogFilters, SearchForm } from '@/features/catalog';
import { Logo } from '@/shared/components/brand/Logo';
import { HamburgerIcon } from '@/shared/components/icons/HamburgerIcon';
import { ROUTES } from '@/shared/constants/routes.constants';
import { NAV_LINK_CLASSES } from '../styles/layout.styles';
import { MainNavigation } from './MainNavigation';
import { MobileMenu } from './MobileMenu';

/** Store header: stays on top while scrolling; the menu becomes a side panel on small screens. */
export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { userAuth } = useAuth();
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const currentSearch =
    pathname === ROUTES.catalog
      ? readCatalogFilters(new URLSearchParams(search)).search
      : undefined;

  const searchCatalog = (searchTerm?: string) => {
    void navigate(catalogPath({ search: searchTerm }));
  };

  return (
    <header className="sticky top-0 z-40 bg-ink">
      <div className="mx-auto flex h-18 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:h-24 lg:px-8">
        <button
          type="button"
          onClick={() => setIsMenuOpen(true)}
          aria-label="Abrir menu"
          className="-ml-2 flex size-10 items-center justify-center rounded-control text-bone hover:text-ember focus-visible:outline-2 focus-visible:outline-ember lg:hidden"
        >
          <HamburgerIcon />
        </button>
        <Link to={ROUTES.home} aria-label="SilverHand, página inicial" className="shrink-0">
          <Logo className="h-13 lg:h-18" />
        </Link>
        <div className="hidden flex-1 justify-center lg:flex">
          <MainNavigation
            listClassName="flex items-center gap-6"
            linkClassName={NAV_LINK_CLASSES}
          />
        </div>
        <SearchForm
          id="header-search"
          key={currentSearch}
          defaultValue={currentSearch}
          onSearch={searchCatalog}
          className="ml-auto hidden w-56 md:block lg:ml-0 xl:w-64"
        />
        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <JukeboxButton />
          <AccountMenu />
          <CartButton isSignedIn={Boolean(userAuth)} />
        </div>
      </div>
      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onSearch={searchCatalog}
      />
    </header>
  );
};

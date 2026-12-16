import { Link } from 'react-router';
import { SearchForm } from '@/features/catalog';
import { Sheet } from '@/shared/components/ui/Sheet';
import { MY_ORDERS_ROUTE, ROUTES } from '@/shared/constants/routes.constants';
import { MOBILE_NAV_LINK_CLASSES } from '../styles/layout.styles';
import { MainNavigation } from './MainNavigation';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onSearch: (search?: string) => void;
}

/** Side menu of small screens: search, categories and account links. */
export const MobileMenu = ({ isOpen, onClose, onSearch }: MobileMenuProps) => {
  const handleSearch = (search?: string) => {
    onSearch(search);
    onClose();
  };

  return (
    <Sheet side="left" surface="dark" isOpen={isOpen} onClose={onClose} title="Menu">
      <div className="flex flex-col gap-6">
        <SearchForm id="mobile-search" onSearch={handleSearch} />
        <MainNavigation
          listClassName="flex flex-col"
          linkClassName={MOBILE_NAV_LINK_CLASSES}
          onNavigate={onClose}
        />
        <ul className="flex flex-col border-t border-stage-raised pt-4">
          <li>
            <Link to={ROUTES.profile} onClick={onClose} className={MOBILE_NAV_LINK_CLASSES}>
              Minha conta
            </Link>
          </li>
          <li>
            <Link to={MY_ORDERS_ROUTE} onClick={onClose} className={MOBILE_NAV_LINK_CLASSES}>
              Meus pedidos
            </Link>
          </li>
        </ul>
      </div>
    </Sheet>
  );
};

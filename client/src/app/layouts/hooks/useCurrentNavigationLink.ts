import { useLocation } from 'react-router';
import { readCatalogFilters } from '@/features/catalog';
import { ROUTES } from '@/shared/constants/routes.constants';
import type { NavigationLink } from '../interfaces/navigation-link.interface';

/** Tells whether a menu link is the open page (a category is open when the catalog shows it). */
export const useCurrentNavigationLink = () => {
  const { pathname, search } = useLocation();
  const isCatalog = pathname === ROUTES.catalog;
  const openCategory = isCatalog
    ? readCatalogFilters(new URLSearchParams(search)).category
    : undefined;

  return (navigationLink: NavigationLink): boolean => {
    if (!isCatalog) return false;
    if (navigationLink.category) return navigationLink.category === openCategory;
    return navigationLink.to === ROUTES.catalog && !openCategory;
  };
};

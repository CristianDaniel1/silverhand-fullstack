import { Link } from 'react-router';
import { catalogPath } from '@/features/catalog';
import { NAVIGATION_LINKS } from '../data/navigation.data';
import { useCurrentNavigationLink } from '../hooks/useCurrentNavigationLink';
import type { NavigationLink } from '../interfaces/navigation-link.interface';

interface MainNavigationProps {
  /** Classes of each link (the header bar and the mobile menu look different). */
  linkClassName: string;
  listClassName: string;
  onNavigate?: () => void;
}

const linkTarget = (navigationLink: NavigationLink): string =>
  navigationLink.category
    ? catalogPath({ category: navigationLink.category })
    : (navigationLink.to ?? '/');

/** Categories, Johnny's picks and the full catalog. */
export const MainNavigation = ({
  linkClassName,
  listClassName,
  onNavigate,
}: MainNavigationProps) => {
  const isCurrent = useCurrentNavigationLink();

  return (
    <nav aria-label="Principal">
      <ul className={listClassName}>
        {NAVIGATION_LINKS.map((navigationLink) => (
          <li key={navigationLink.label}>
            <Link
              to={linkTarget(navigationLink)}
              onClick={onNavigate}
              aria-current={isCurrent(navigationLink) ? 'page' : undefined}
              className={linkClassName}
            >
              {navigationLink.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

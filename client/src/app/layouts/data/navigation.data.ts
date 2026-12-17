import { FEATURED_SECTION_ID, ROUTES } from '@/shared/constants/routes.constants';
import type { NavigationLink } from '../interfaces/navigation-link.interface';

/** Main menu of the store (header on large screens, side menu on small ones). */
export const NAVIGATION_LINKS: NavigationLink[] = [
  { label: 'Guitarras', category: 'guitarra' },
  { label: 'Contrabaixos', category: 'contrabaixo' },
  { label: 'Violões', category: 'violao' },
  { label: 'Qual é o seu som?', to: ROUTES.toneFinder },
  { label: 'Escolhas do Johnny', to: `${ROUTES.home}#${FEATURED_SECTION_ID}` },
  { label: 'Todos', to: ROUTES.catalog },
];

import { GuitarIcon } from '@/shared/components/icons/GuitarIcon';
import { HomeIcon } from '@/shared/components/icons/HomeIcon';
import { PackageIcon } from '@/shared/components/icons/PackageIcon';
import { UserIcon } from '@/shared/components/icons/UserIcon';
import { ADMIN_ROUTES } from '@/shared/constants/routes.constants';
import type { SidebarLink } from '../interfaces/sidebar-link.interface';

/** Sections of the admin panel. */
export const SIDEBAR_LINKS: SidebarLink[] = [
  { to: ADMIN_ROUTES.dashboard, label: 'Visão geral', icon: HomeIcon, end: true },
  { to: ADMIN_ROUTES.orders, label: 'Pedidos', icon: PackageIcon },
  { to: ADMIN_ROUTES.instruments, label: 'Instrumentos', icon: GuitarIcon },
  { to: ADMIN_ROUTES.users, label: 'Usuários', icon: UserIcon },
];

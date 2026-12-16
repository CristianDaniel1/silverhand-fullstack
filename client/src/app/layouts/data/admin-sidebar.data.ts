import { PackageIcon } from '@/shared/components/icons/PackageIcon';
import type { SidebarLink } from '../interfaces/sidebar-link.interface';

/** Sections of the admin panel. Users and instruments arrive with the panel in stage 8. */
export const SIDEBAR_LINKS: SidebarLink[] = [
  { to: 'pedidos', label: 'Pedidos', icon: PackageIcon },
];

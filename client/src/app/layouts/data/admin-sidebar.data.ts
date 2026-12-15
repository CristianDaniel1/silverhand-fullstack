import { GuitarIcon } from '@/shared/components/icons/GuitarIcon';
import { PackageIcon } from '@/shared/components/icons/PackageIcon';
import { PlusIcon } from '@/shared/components/icons/PlusIcon';
import { UserIcon } from '@/shared/components/icons/UserIcon';
import type { SidebarLink } from '../interfaces/sidebar-link.interface';

/** Sections of the admin panel. Only "pedidos" exists so far; the rest arrives in stage 8. */
export const SIDEBAR_LINKS: SidebarLink[] = [
  { to: 'pedidos', label: 'Pedidos', icon: PackageIcon },
  { to: 'usuarios', label: 'Usuários', icon: UserIcon },
  { to: 'instrumentos', label: 'Instrumentos', icon: GuitarIcon },
  { to: 'instrumentos/novo', label: 'Novos instrumentos', icon: PlusIcon },
  { to: 'usuarios/novo', label: 'Novos usuários', icon: PlusIcon },
];

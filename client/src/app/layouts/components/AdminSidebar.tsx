import { NavLink } from 'react-router';
import { cn } from '@/shared/lib/cn';
import { SIDEBAR_LINKS } from '../data/admin-sidebar.data';

export const AdminSidebar = () => (
  <nav aria-label="Seções do painel">
    <ul className="flex gap-1 lg:flex-col">
      {SIDEBAR_LINKS.map((sidebarLink) => (
        <li key={sidebarLink.to}>
          <NavLink
            to={sidebarLink.to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-2 rounded-control px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-ember',
                isActive ? 'bg-ink text-bone' : 'text-ink hover:bg-paper-muted',
              )
            }
          >
            <sidebarLink.icon className="size-5" />
            {sidebarLink.label}
          </NavLink>
        </li>
      ))}
    </ul>
  </nav>
);

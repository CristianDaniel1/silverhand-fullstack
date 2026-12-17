import { NavLink } from 'react-router';
import { cn } from '@/shared/lib/cn';
import { SIDEBAR_LINKS } from '../data/admin-sidebar.data';

/** Sections of the panel: a column on large screens, a scrollable row of tabs on small ones. */
export const AdminSidebar = () => (
  <nav aria-label="Seções do painel" className="-mx-4 overflow-x-auto px-4 lg:mx-0 lg:px-0">
    <ul className="flex gap-1 lg:flex-col">
      {SIDEBAR_LINKS.map((sidebarLink) => (
        <li key={sidebarLink.to} className="shrink-0">
          <NavLink
            to={sidebarLink.to}
            end={sidebarLink.end}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-2 rounded-control px-4 py-3 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-ember',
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

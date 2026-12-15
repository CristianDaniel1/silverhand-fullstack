import { NavLink } from 'react-router';
import { cn } from '@/shared/lib/cn';
import { SIDEBAR_LINKS } from '../data/admin-sidebar.data';

export const AdminSidebar = () => (
  <nav aria-label="Seções do painel" className="h-full border-r">
    <ul className="grid text-sm font-medium">
      {SIDEBAR_LINKS.map((sidebarLink) => (
        <li key={sidebarLink.to}>
          <NavLink
            to={sidebarLink.to}
            className={({ isActive }) =>
              cn(
                'flex w-full items-center gap-2 px-6 py-5 tracking-wide text-secundary/80 duration-300',
                isActive ? 'border-b-transparent bg-primary/90' : 'border-b hover:bg-slate-100',
              )
            }
          >
            <sidebarLink.icon />
            {sidebarLink.label}
          </NavLink>
        </li>
      ))}
    </ul>
  </nav>
);

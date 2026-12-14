import { NavLink } from 'react-router';
import { GuitarIcon } from '../icons/GuitarIcon';
import { PackageIcon } from '../icons/PackageIcon';
import { UserIcon } from '../icons/UserIcon';
import { PlusIcon } from '../icons/PlusIcon';

export const Sidebar = () => (
  <div className="h-full border-r">
    <ul className="grid text-sm font-medium">
      <li>
        <NavLink
          to="pedidos"
          className={({ isActive }) =>
            `px-6 py-5 tracking-wide ${
              isActive ? 'border-b-transparent bg-primary/90' : 'border-b hover:bg-slate-100'
            } flex w-full items-center gap-2 text-secundary/80 duration-300`
          }
        >
          <PackageIcon />
          Pedidos
        </NavLink>
      </li>
      <li>
        <NavLink
          to="usuarios"
          className={({ isActive }) =>
            `px-6 py-5 tracking-wide ${
              isActive ? 'border-b-transparent bg-primary/90' : 'border-b hover:bg-slate-100'
            } flex w-full items-center gap-2 text-secundary/80 duration-300`
          }
        >
          <UserIcon />
          Usuários
        </NavLink>
      </li>
      <li>
        <NavLink
          to="instrumentos"
          className={({ isActive }) =>
            `px-6 py-5 tracking-wide ${
              isActive ? 'border-b-transparent bg-primary/90' : 'border-b hover:bg-slate-100'
            } flex w-full items-center gap-2 text-secundary/80 duration-300`
          }
        >
          <GuitarIcon />
          Instrumentos
        </NavLink>
      </li>
      <li>
        <NavLink
          to="instrumentos"
          className={({ isActive }) =>
            `px-6 py-5 tracking-wide ${
              isActive ? 'border-b-transparent bg-primary/90' : 'border-b hover:bg-slate-100'
            } flex w-full items-center gap-2 text-secundary/80 duration-300`
          }
        >
          <PlusIcon />
          Novos instrumentos
        </NavLink>
      </li>
      <li>
        <NavLink
          to="instrumentos"
          className={({ isActive }) =>
            `px-6 py-5 tracking-wide ${
              isActive ? 'border-b-transparent bg-primary/90' : 'border-b hover:bg-slate-100'
            } flex w-full items-center gap-2 text-secundary/80 duration-300`
          }
        >
          <PlusIcon />
          Novos usuários
        </NavLink>
      </li>
    </ul>
  </div>
);

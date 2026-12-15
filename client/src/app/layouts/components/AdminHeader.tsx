import { Link } from 'react-router';
import logoWhite from '@/assets/logo-white.png';
import { useLogout } from '@/features/auth';
import { HomeIcon } from '@/shared/components/icons/HomeIcon';
import { SignOutIcon } from '@/shared/components/icons/SignOutIcon';
import { UserCircleIcon } from '@/shared/components/icons/UserCircleIcon';

export const AdminHeader = () => {
  const { mutate: logout } = useLogout();

  return (
    <header className="fixed z-50 w-full overflow-x-clip bg-white text-secundary/80 shadow-md">
      <div className="relative max-container mx-auto my-0 flex h-[65px] items-center justify-between gap-4 padding-x font-medium tracking-wide lg:h-24">
        <Link to="/" className="flex h-full items-center gap-2 pt-[4px]">
          <div className="aspect-video h-full">
            <img
              src={logoWhite}
              height={120}
              width={180}
              alt="Logo Silverhand Store"
              className="h-full object-contain"
            />
          </div>
        </Link>

        <div className="font-merry text-2xl">
          Painel de <span className="text-primary">Administrador</span>
        </div>
        <ul className="flex items-center justify-center gap-4">
          <li>
            <Link to="/" aria-label="Página inicial">
              <HomeIcon className="size-8 duration-200 hover:text-primary" />
            </Link>
          </li>
          <li>
            <Link to="/perfil" aria-label="Meu perfil">
              <UserCircleIcon className="size-8 duration-200 hover:text-primary" />
            </Link>
          </li>
          <li>
            <button
              type="button"
              onClick={() => logout()}
              className="z-1 flex items-center justify-center gap-2 rounded-sm border-2 border-transparent bg-primary px-8 py-2 font-bold tracking-wider text-secundary duration-200 active:border-primary active:bg-white active:text-primary sm:hover:border-primary sm:hover:bg-white sm:hover:text-primary sm:active:bg-primary sm:active:text-secundary"
            >
              <SignOutIcon />
              Sair
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
};

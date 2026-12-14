import { Link } from 'react-router';
import { UserIcon } from '../icons/UserIcon.tsx';
import { useAuth } from '../../hooks/queries/useAuth.ts';
import { UserCircleIcon } from '../icons/UserCircleIcon.tsx';
import { firstNameFormat } from '../../utils/stringFormatters.ts';
import { SignOutIcon } from '../icons/SignOutIcon.tsx';
import { HomeIcon } from '../icons/HomeIcon.tsx';
import { LockOpenIcon } from '../icons/LockOpenIcon.tsx';
import { useLogout } from '../../hooks/mutations/useLogout.ts';
import { Spinner } from '../ui/Spinner.tsx';

export const LoggedMenu = () => {
  const { userAuth, isError, isPending } = useAuth();
  const { mutate, isPending: IsLogginOut } = useLogout();

  function handleLogout() {
    mutate();
  }

  const name = !isPending && userAuth && firstNameFormat(userAuth.name);

  if (isError || isPending)
    return (
      <Link
        to="/login"
        aria-label="ir para o login"
        className="flex px-3 py-3 duration-200 hover:text-primary sm:items-center sm:gap-2"
      >
        <UserIcon />
        <span className="hidden lg:inline-block">Entrar</span>
      </Link>
    );
  else
    return (
      <div className="menu relative z-40 lg:z-50">
        <button className="flex items-center justify-center gap-2 rounded-full duration-200 hover:text-primary">
          {userAuth?.profilePic ? (
            <div className="size-8 rounded-full">
              <img
                src={userAuth.profilePic}
                alt="Foto de perfil"
                className="h-full w-full rounded-full object-cover"
              />
            </div>
          ) : (
            <UserCircleIcon className="size-8 object-cover" />
          )}
          <span className="hidden sm:inline-block">{name && name.length > 15 ? '' : name}</span>
        </button>
        <ul className="menu-list absolute bottom-0 right-0 z-10 grid w-[12rem] translate-y-full grid-cols-1 bg-inherit pt-4 text-left font-normal text-secundary/90 shadow-lg duration-300 sm:right-0">
          {!isPending && userAuth && userAuth.role === 'ADMIN_ROLE' && (
            <li>
              <Link
                to="/admin"
                className="flex h-full w-full items-center gap-2 border-b border-b-secundary/10 bg-white px-4 py-3 duration-200 hover:bg-neutral-200 active:bg-white active:text-primary"
              >
                <LockOpenIcon /> Admin
              </Link>
            </li>
          )}
          <li>
            <Link
              to="/perfil"
              className="flex h-full w-full items-center gap-2 border-b border-b-secundary/10 bg-white px-4 py-3 duration-200 hover:bg-neutral-200 active:bg-white active:text-primary"
            >
              <UserIcon /> Meu perfil
            </Link>
          </li>
          <li>
            <Link
              to="/"
              className="flex h-full w-full items-center gap-2 border-b border-b-secundary/10 bg-white px-4 py-3 duration-200 hover:bg-neutral-200 active:bg-white active:text-primary"
            >
              <HomeIcon /> Página inicial
            </Link>
          </li>
          <li>
            <button
              onClick={handleLogout}
              className="flex h-full w-full items-center gap-2 border-b border-b-secundary/10 bg-white px-4 py-3 text-left duration-200 hover:bg-neutral-200 active:bg-white active:text-primary"
            >
              {IsLogginOut ? <Spinner className="size-6" /> : <SignOutIcon />} Sair
            </button>
          </li>
        </ul>
      </div>
    );
};

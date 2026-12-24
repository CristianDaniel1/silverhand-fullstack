import { useEffect, useId, useRef } from 'react';
import { Link } from 'react-router';
import { LockOpenIcon } from '@/shared/components/icons/LockOpenIcon';
import { PackageIcon } from '@/shared/components/icons/PackageIcon';
import { SignOutIcon } from '@/shared/components/icons/SignOutIcon';
import { UserCircleIcon } from '@/shared/components/icons/UserCircleIcon';
import { UserIcon } from '@/shared/components/icons/UserIcon';
import { MY_ORDERS_ROUTE, ROUTES } from '@/shared/constants/routes.constants';
import { firstName } from '@/shared/utils/string.utils';
import { useLogout } from '../hooks/mutations/useLogout';
import { useAuth } from '../hooks/queries/useAuth';
import {
  ACCOUNT_MENU_ITEM_CLASSES,
  HEADER_ICON_BUTTON_CLASSES,
} from '../styles/account-menu.styles';

/** Gap between the account button and its menu, in pixels. */
const MENU_OFFSET_PX = 8;

/**
 * "Entrar" for visitors; for signed-in users, a menu built on the native popover
 * (closes on Esc and on a click outside, and returns focus by itself).
 */
export const AccountMenu = () => {
  const { userAuth, isPending } = useAuth();
  const { mutate: logout, isPending: isLoggingOut } = useLogout();
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  // The popover lives in the top layer, so it is placed right under its button on opening.
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    const placeUnderButton = (event: Event) => {
      const button = buttonRef.current;
      if (!button || !(event instanceof ToggleEvent) || event.newState !== 'open') return;
      const buttonRect = button.getBoundingClientRect();
      menu.style.top = `${buttonRect.bottom + MENU_OFFSET_PX}px`;
      menu.style.right = `${Math.max(document.documentElement.clientWidth - buttonRect.right, MENU_OFFSET_PX)}px`;
    };

    menu.addEventListener('beforetoggle', placeUnderButton);
    return () => menu.removeEventListener('beforetoggle', placeUnderButton);
  }, [userAuth]);

  const closeMenu = () => menuRef.current?.hidePopover();

  if (isPending || !userAuth) {
    return (
      <Link to={ROUTES.login} className={HEADER_ICON_BUTTON_CLASSES}>
        <UserIcon />
        <span className="hidden text-sm font-semibold lg:inline">Entrar</span>
      </Link>
    );
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        popoverTarget={menuId}
        className={HEADER_ICON_BUTTON_CLASSES}
      >
        {userAuth.profilePic ? (
          <img src={userAuth.profilePic} alt="" className="size-7 rounded-full object-cover" />
        ) : (
          <UserCircleIcon className="size-7" />
        )}
        <span className="hidden max-w-28 truncate text-sm font-semibold lg:inline">
          {firstName(userAuth.name)}
        </span>
        <span className="sr-only lg:hidden">Minha conta</span>
      </button>
      <div
        ref={menuRef}
        id={menuId}
        popover="auto"
        className="fixed inset-auto m-0 w-60 border border-stage-raised bg-stage p-2 text-bone shadow-2xl"
      >
        <p className="truncate px-3 py-2 text-sm text-chrome">{userAuth.email}</p>
        <ul className="flex flex-col">
          <li>
            <Link to={ROUTES.profile} onClick={closeMenu} className={ACCOUNT_MENU_ITEM_CLASSES}>
              <UserIcon className="size-5" /> Minha conta
            </Link>
          </li>
          <li>
            <Link to={MY_ORDERS_ROUTE} onClick={closeMenu} className={ACCOUNT_MENU_ITEM_CLASSES}>
              <PackageIcon className="size-5" /> Meus pedidos
            </Link>
          </li>
          {userAuth.role === 'ADMIN_ROLE' && (
            <li>
              <Link to={ROUTES.admin} onClick={closeMenu} className={ACCOUNT_MENU_ITEM_CLASSES}>
                <LockOpenIcon className="size-5" /> Painel admin
              </Link>
            </li>
          )}
          <li className="mt-1 border-t border-stage-raised pt-1">
            <button
              type="button"
              disabled={isLoggingOut}
              onClick={() => logout()}
              className={ACCOUNT_MENU_ITEM_CLASSES}
            >
              <SignOutIcon className="size-5" /> {isLoggingOut ? 'Saindo…' : 'Sair'}
            </button>
          </li>
        </ul>
      </div>
    </>
  );
};

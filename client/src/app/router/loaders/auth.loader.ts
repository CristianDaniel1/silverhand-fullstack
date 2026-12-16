import { redirect, type LoaderFunctionArgs } from 'react-router';
import { ROUTES } from '@/shared/constants/routes.constants';
import type { Role } from '@/shared/interfaces/user.interface';
import { isApiError } from '@/shared/lib/api-error';
import { loginRouteReturningTo } from '@/shared/utils/redirect.utils';
import { fetchCachedSession } from './session.utils';

/**
 * Lets only signed-in users in: visitors go to the login (and come back after it),
 * other roles go to the home page.
 *
 * @param allowedRoles - Roles that may open the route; any role when omitted.
 */
export const createAuthLoader =
  (allowedRoles?: Role[]) =>
  async ({ request }: Pick<LoaderFunctionArgs, 'request'>) => {
    try {
      const user = await fetchCachedSession();
      if (allowedRoles && !allowedRoles.includes(user.role)) return redirect(ROUTES.home);
      return user;
    } catch (error) {
      if (!isApiError(error) || !error.isUnauthorized) throw error;

      const { pathname, search } = new URL(request.url);
      return redirect(loginRouteReturningTo(`${pathname}${search}`));
    }
  };

/** Keeps signed-in users out of the login and sign-up pages. */
export const guestLoader = async () => {
  try {
    await fetchCachedSession();
    return redirect(ROUTES.profile);
  } catch (error) {
    if (isApiError(error) && error.isUnauthorized) return null;
    throw error;
  }
};

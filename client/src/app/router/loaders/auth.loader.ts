import { redirect } from 'react-router';
import type { Role } from '@/shared/interfaces/user.interface';
import { isApiError } from '@/shared/lib/api-error';
import { fetchCachedSession } from './session.utils';

/**
 * Lets only signed-in users in: visitors go to the login and other roles to the home page.
 *
 * @param allowedRoles - Roles that may open the route; any role when omitted.
 */
export const createAuthLoader = (allowedRoles?: Role[]) => async () => {
  try {
    const user = await fetchCachedSession();
    if (allowedRoles && !allowedRoles.includes(user.role)) return redirect('/');
    return user;
  } catch (error) {
    if (isApiError(error) && error.isUnauthorized) return redirect('/login');
    throw error;
  }
};

/** Keeps signed-in users out of the login and sign-up pages. */
export const guestLoader = async () => {
  try {
    await fetchCachedSession();
    return redirect('/perfil');
  } catch (error) {
    if (isApiError(error) && error.isUnauthorized) return null;
    throw error;
  }
};

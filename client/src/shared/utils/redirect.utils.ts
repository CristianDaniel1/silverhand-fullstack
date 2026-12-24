import { RETURN_TO_PARAM, ROUTES } from '../constants/routes.constants';

/**
 * A return path from the URL, only when it stays inside the store (neither "//evil.com" nor
 * "/\evil.com"), so the login cannot be used to send people to another site.
 */
export const safeReturnPath = (path: string | null): string | undefined => {
  if (!path?.startsWith('/') || !URL.canParse(path, window.location.origin)) return undefined;

  const { origin, pathname, search, hash } = new URL(path, window.location.origin);
  return origin === window.location.origin ? `${pathname}${search}${hash}` : undefined;
};

/** Login link that brings the user back to `returnPath` afterwards. */
export const loginRouteReturningTo = (returnPath: string): string =>
  `${ROUTES.login}?${new URLSearchParams({ [RETURN_TO_PARAM]: returnPath }).toString()}`;

import { RETURN_TO_PARAM, ROUTES } from '../constants/routes.constants';

/**
 * A return path from the URL, only when it stays inside the store (no "//evil.com"),
 * so the login cannot be used to send people to another site.
 */
export const safeReturnPath = (path: string | null): string | undefined =>
  path?.startsWith('/') && !path.startsWith('//') ? path : undefined;

/** Login link that brings the user back to `returnPath` afterwards. */
export const loginRouteReturningTo = (returnPath: string): string =>
  `${ROUTES.login}?${new URLSearchParams({ [RETURN_TO_PARAM]: returnPath }).toString()}`;

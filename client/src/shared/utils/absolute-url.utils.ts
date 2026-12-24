import { SITE_URL } from '../config/env';

/** Full public address of a path of the store; full URLs stay as they are. */
export const absoluteUrl = (pathOrUrl: string) =>
  pathOrUrl.startsWith('http') ? pathOrUrl : `${SITE_URL}${pathOrUrl}`;

import { matchRoutes, type RouteObject } from 'react-router';
import { reportError } from '@/shared/lib/report-error';

/**
 * Downloads the code of the page a path opens, without opening it. Repeated calls cost
 * nothing: the browser keeps each module after the first download.
 */
export const preloadPage = async (routes: RouteObject[], path: string): Promise<void> => {
  const matches = matchRoutes(routes, path) ?? [];
  const downloads = matches.map(({ route }) =>
    typeof route.lazy === 'function' ? route.lazy() : undefined,
  );

  try {
    await Promise.all(downloads);
  } catch (error) {
    reportError(`preload: ${path}`, error);
  }
};

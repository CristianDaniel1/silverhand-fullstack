import { DEFAULT_API_URL } from '../constants/http.constants';

const withoutTrailingSlash = (url: string) => (url.endsWith('/') ? url.slice(0, -1) : url);

/**
 * Demo mode (VITE_APP_MODE=demo): the store runs alone in the browser and a mock API answers
 * every request. Statically false in the regular build, so demo-only code is dropped.
 */
export const IS_DEMO = import.meta.env.VITE_APP_MODE === 'demo';

/** Base URL of the API (VITE_API_URL), without a trailing slash. */
export const API_URL = withoutTrailingSlash(import.meta.env.VITE_API_URL ?? DEFAULT_API_URL);

/**
 * Public address of the store, for canonical links, Open Graph and the sitemap
 * (VITE_SITE_URL in production; the current origin otherwise).
 */
export const SITE_URL = withoutTrailingSlash(
  import.meta.env.VITE_SITE_URL ?? window.location.origin,
);

/** Path the store is served from, with a trailing slash. */
export const BASE_PATH = import.meta.env.BASE_URL;

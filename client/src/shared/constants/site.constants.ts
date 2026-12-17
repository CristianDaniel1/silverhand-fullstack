/**
 * Public address of the store, for canonical links, Open Graph and the sitemap
 * (VITE_SITE_URL in production; the current origin otherwise).
 */
export const SITE_URL = (import.meta.env.VITE_SITE_URL ?? window.location.origin).replace(
  /\/$/,
  '',
);

export const SITE_NAME = 'SilverHand';

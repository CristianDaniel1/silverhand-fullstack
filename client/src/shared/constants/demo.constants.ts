/**
 * Demo mode (VITE_APP_MODE=demo): the store runs alone in the browser and a mock API answers
 * every request. Statically false in the regular build, so demo-only code is dropped.
 */
export const IS_DEMO = import.meta.env.VITE_APP_MODE === 'demo';

/** localStorage key of the demo's data (cart, orders, account changes). */
export const DEMO_STORAGE_KEY = 'silverhand:demo-db';

/**
 * Window event the demo sends when saving starts or stops failing (full quota, blocked storage).
 * `detail` is true while the latest changes live only in memory.
 */
export const DEMO_STORAGE_FULL_EVENT = 'silverhand:demo-storage-full';

/** The single demo account: an admin, so it reaches the store and the admin panel. */
export const DEMO_ACCOUNT = {
  name: 'Fã do Johnny',
  email: 'demo@silverhand.dev',
  password: 'samurai2077',
};

/** Repository of the project, linked from the demo banner. */
export const REPOSITORY_URL = 'https://github.com/CristianDaniel1/silverhand-fullstack';

/** Prefix of the demo's reset tokens; the e-mail travels in the token itself. */
const DEMO_RESET_TOKEN_PREFIX = 'demo.';

/** Reset token of an account in demo mode (there is no e-mail; the page shows the link). */
export const demoResetToken = (email: string) => `${DEMO_RESET_TOKEN_PREFIX}${email.toLowerCase()}`;

/** E-mail inside a demo reset token, or undefined for any other token. */
export const emailFromDemoResetToken = (token: string): string | undefined =>
  token.startsWith(DEMO_RESET_TOKEN_PREFIX)
    ? token.slice(DEMO_RESET_TOKEN_PREFIX.length)
    : undefined;

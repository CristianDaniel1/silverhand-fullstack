/** Access tokens are short-lived: a stolen one is useless after a few minutes. */
export const ACCESS_TOKEN_TTL_SECONDS = 15 * 60;

/** How long a refresh token (and so a login) lasts without use. */
export const REFRESH_TOKEN_TTL_MS = 30 * 24 * 60 * 60 * 1000;

/** How long a password reset link stays valid. */
export const RESET_TOKEN_TTL_MS = 30 * 60 * 1000;

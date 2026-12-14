/** Lifetime of the access token JWT (jsonwebtoken format). */
export const ACCESS_TOKEN_DURATION = '7d';

/** Lifetime of the access token cookie; must match {@link ACCESS_TOKEN_DURATION}. */
export const ACCESS_TOKEN_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

export const ACCESS_TOKEN_COOKIE = 'access_token';
export const RESET_TOKEN_COOKIE = 'reset_token';

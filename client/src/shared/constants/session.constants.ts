/**
 * Query key of the signed-in user. Shared because several features change that user
 * (sign in, sign out, profile updates) and must refresh it.
 */
export const SESSION_QUERY_KEY = ['auth', 'session'] as const;

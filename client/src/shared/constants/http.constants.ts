/** API used when VITE_API_URL is not set (the local server). */
export const DEFAULT_API_URL = 'http://localhost:3000/api/v1';

/** Endpoints that must not trigger a session refresh when they answer 401. */
export const NO_REFRESH_PATHS = ['auth/login', 'auth/register', 'auth/refresh', 'auth/logout'];

/** Name of the browser lock held while a tab renews the session. */
export const REFRESH_LOCK = 'silverhand:refresh-session';

/** Message when the API (or the network) gives no usable message. */
export const UNEXPECTED_ERROR_MESSAGE = 'Ocorreu um erro inesperado, tente novamente.';

/** Message when an API response does not match its contract. */
export const INVALID_RESPONSE_MESSAGE = 'Recebemos uma resposta inesperada do servidor.';

import { setupServer } from 'msw/node';

/** Base URL the HTTP client uses in tests (VITE_API_URL is not set). */
export const API_URL = 'http://localhost:3000/api/v1';

/** Each test declares the endpoints it needs with `server.use(...)`. */
export const server = setupServer();

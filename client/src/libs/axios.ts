import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';

const DEFAULT_API_URL = 'http://localhost:3000/api/v1';

/** Endpoints that must not trigger a session refresh when they answer 401. */
const NO_REFRESH_PATHS = ['auth/login', 'auth/register', 'auth/refresh', 'auth/logout'];

export const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? DEFAULT_API_URL,
  withCredentials: true,
});

interface RetriableRequest extends InternalAxiosRequestConfig {
  hasRetried?: boolean;
}

/** Shared by concurrent 401 responses, so the session is refreshed only once. */
let pendingRefresh: Promise<void> | null = null;

const refreshSession = () => {
  pendingRefresh ??= axiosInstance
    .post('auth/refresh')
    .then(() => undefined)
    .finally(() => {
      pendingRefresh = null;
    });
  return pendingRefresh;
};

// Access tokens last 15 minutes: on a 401, renew the session once and replay the request.
axiosInstance.interceptors.response.use(undefined, async (error: AxiosError) => {
  const request = error.config as RetriableRequest | undefined;
  const isRefreshable =
    error.response?.status === 401 &&
    request &&
    !request.hasRetried &&
    !NO_REFRESH_PATHS.some((path) => request.url?.includes(path));

  if (!isRefreshable) throw error;

  request.hasRetried = true;
  try {
    await refreshSession();
  } catch {
    throw error;
  }
  return axiosInstance(request);
});

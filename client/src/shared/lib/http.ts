import axios, { type AxiosError } from 'axios';
import { DEFAULT_API_URL, NO_REFRESH_PATHS } from '../constants/http.constants';
import type { ApiErrorBody } from '../interfaces/api-error.interface';
import type { RetriableRequest } from '../interfaces/retriable-request.interface';
import { ApiError } from './api-error';

/** HTTP client of the API. Every failed request rejects with an ApiError. */
export const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? DEFAULT_API_URL,
  withCredentials: true,
});

/** Shared by concurrent 401 responses, so the session is refreshed only once. */
let pendingRefresh: Promise<void> | null = null;

const refreshSession = () => {
  pendingRefresh ??= http
    .post('auth/refresh')
    .then(() => undefined)
    .finally(() => {
      pendingRefresh = null;
    });
  return pendingRefresh;
};

const toApiError = (error: AxiosError<ApiErrorBody>) => {
  const body = error.response?.data;
  return new ApiError(body?.error ?? '', error.response?.status ?? 0, body?.code, body?.details);
};

const shouldRefreshSession = (error: AxiosError, request?: RetriableRequest) => {
  if (error.response?.status !== 401 || !request || request.hasRetried) return false;
  return !NO_REFRESH_PATHS.some((path) => request.url?.includes(path));
};

// Access tokens last 15 minutes: on a 401, renew the session once and replay the request.
http.interceptors.response.use(undefined, async (error: unknown) => {
  // Aborted requests (such as a query that was cancelled) keep their own error type.
  if (axios.isCancel(error) || !axios.isAxiosError<ApiErrorBody>(error)) throw error;

  const request: RetriableRequest | undefined = error.config;
  if (!shouldRefreshSession(error, request) || !request) throw toApiError(error);

  request.hasRetried = true;
  try {
    await refreshSession();
  } catch {
    throw toApiError(error);
  }
  return http(request);
});

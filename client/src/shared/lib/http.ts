import axios, { type AxiosError } from 'axios';
import { API_URL } from '../config/env';
import { NO_REFRESH_PATHS, REFRESH_LOCK } from '../constants/http.constants';
import type { ApiErrorBody } from '../interfaces/api-error.interface';
import type { RetriableRequest } from '../interfaces/retriable-request.interface';
import { ApiError } from './api-error';

/** HTTP client of the API. Every failed request rejects with an ApiError. */
export const http = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

/**
 * Renews the session, one tab at a time. Two tabs sending the same refresh token would look
 * like a stolen token to the API, which ends every session of the account. Browsers only offer
 * locks in secure contexts (HTTPS or localhost); elsewhere the refresh goes without one.
 */
const requestRefresh = async () => {
  const sendRefresh = () => http.post('auth/refresh');
  if (!('locks' in navigator)) return sendRefresh();
  return navigator.locks.request(REFRESH_LOCK, sendRefresh);
};

/** Shared by concurrent 401 responses, so the session is refreshed only once. */
let pendingRefresh: Promise<void> | null = null;

const refreshSession = () => {
  pendingRefresh ??= requestRefresh()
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

/**
 * Access tokens last 15 minutes: on a 401, renews the session once and replays the request.
 * Aborted requests (such as a query that was cancelled) keep their own error type.
 */
const handleFailedRequest = async (error: unknown) => {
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
};

http.interceptors.response.use(undefined, handleFailedRequest);

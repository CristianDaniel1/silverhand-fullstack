import type { InternalAxiosRequestConfig } from 'axios';

/** Request config marked once it was replayed after a session refresh. */
export interface RetriableRequest extends InternalAxiosRequestConfig {
  hasRetried?: boolean;
}

import { DEFAULT_API_URL } from '@/shared/constants/http.constants';

/** Base URL the store calls (`/api/v1` in the demo build), so handlers match its requests. */
export const API_URL = (import.meta.env.VITE_API_URL ?? DEFAULT_API_URL).replace(/\/$/, '');

export const apiPath = (path: string) => `${API_URL}${path}`;

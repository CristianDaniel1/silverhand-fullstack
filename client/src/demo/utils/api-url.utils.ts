import { API_URL } from '@/shared/config/env';

/** Address of an API path (`/api/v1/...` in the demo build), so handlers match the requests. */
export const apiPath = (path: string) => `${API_URL}${path}`;

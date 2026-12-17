/** Root of every instrument query (store and admin), so one invalidation refreshes them all. */
export const INSTRUMENTS_QUERY_KEY = ['instruments'] as const;

/** Statuses where retrying a query cannot help: the answer will be the same. */
export const NON_RETRYABLE_STATUSES = new Set([400, 401, 403, 404, 409, 422]);

/** Retries of a failed query (network errors, 5xx). */
export const MAX_QUERY_RETRIES = 2;

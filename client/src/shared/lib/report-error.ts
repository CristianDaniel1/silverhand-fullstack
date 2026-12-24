import { isApiError } from './api-error';

/**
 * Single place where unexpected errors are reported.
 *
 * @param context - What was being done, such as "checkout: submit order".
 */
export const reportError = (context: string, error: unknown): void => {
  console.error(`[${context}]`, error);
};

/** Whether the API refused the request on purpose (4xx), which the UI already explains. */
const isRefusal = (error: unknown): boolean =>
  isApiError(error) && error.status >= 400 && error.status < 500;

/** Reports a failed request, unless the API simply refused it (such as a wrong password). */
export const reportRequestError = (context: string, error: unknown): void => {
  if (!isRefusal(error)) reportError(context, error);
};

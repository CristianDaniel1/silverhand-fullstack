import * as z from 'zod/mini';
import { INVALID_RESPONSE_MESSAGE } from '../constants/http.constants';
import { ApiError } from './api-error';

/**
 * Checks an API response against its contract. A response out of shape becomes an ApiError
 * (code INVALID_RESPONSE, with the mismatched fields as details) here, instead of a crash
 * somewhere in the UI.
 *
 * Response contracts use `zod/mini`, which tree-shakes: every page validates its data without
 * pulling the full Zod (kept for the forms) into the first load.
 *
 * @param schema - Contract of the response.
 * @param data - Body returned by the API.
 */
export const parseResponse = <Output>(schema: z.ZodMiniType<Output>, data: unknown): Output => {
  const result = z.safeParse(schema, data);
  if (result.success) return result.data;

  const details = result.error.issues.map((issue) => ({
    field: issue.path.join('.'),
    message: issue.message,
  }));
  throw new ApiError(INVALID_RESPONSE_MESSAGE, 200, 'INVALID_RESPONSE', details);
};

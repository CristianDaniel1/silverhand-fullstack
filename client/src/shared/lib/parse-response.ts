import type { z } from 'zod';
import { INVALID_RESPONSE_MESSAGE } from '../constants/http.constants';
import { ApiError } from './api-error';

/**
 * Checks an API response against its contract. A response out of shape becomes an ApiError
 * (code INVALID_RESPONSE, with the mismatched fields as details) here, instead of a crash
 * somewhere in the UI.
 *
 * @param schema - Contract of the response.
 * @param data - Body returned by the API.
 */
export const parseResponse = <Output>(schema: z.ZodType<Output>, data: unknown): Output => {
  const result = schema.safeParse(data);
  if (result.success) return result.data;

  const details = result.error.issues.map((issue) => ({
    field: issue.path.join('.'),
    message: issue.message,
  }));
  throw new ApiError(INVALID_RESPONSE_MESSAGE, 200, 'INVALID_RESPONSE', details);
};

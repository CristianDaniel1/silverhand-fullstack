import { UNEXPECTED_ERROR_MESSAGE } from '../constants/http.constants';
import type { ApiFieldError } from '../interfaces/api-error.interface';

/** Failure of an API request, with the API's message and stable code (`{ error, code, details }`). */
export class ApiError extends Error {
  constructor(
    message: string,
    /** HTTP status; 0 when the request never got a response (network down, CORS). */
    public readonly status: number,
    public readonly code = 'UNKNOWN_ERROR',
    public readonly details: ApiFieldError[] = [],
  ) {
    super(message || UNEXPECTED_ERROR_MESSAGE);
    this.name = 'ApiError';
  }

  get isUnauthorized(): boolean {
    return this.status === 401;
  }

  get isNotFound(): boolean {
    return this.status === 404;
  }
}

/** Narrows an unknown failure (such as a query error) to an ApiError. */
export const isApiError = (error: unknown): error is ApiError => error instanceof ApiError;

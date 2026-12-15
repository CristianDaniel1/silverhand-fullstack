/** Field error returned by the API on validation failures (422). */
export interface ApiFieldError {
  field: string;
  message: string;
}

/** Error body of the API: `{ error, code, details? }`. */
export interface ApiErrorBody {
  error?: string;
  code?: string;
  details?: ApiFieldError[];
}

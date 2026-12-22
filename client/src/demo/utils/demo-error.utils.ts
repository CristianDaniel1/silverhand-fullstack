import { HttpResponse } from 'msw';

interface FieldError {
  field: string;
  message: string;
}

/**
 * An API error in the API's format (`{ error, code, details? }`). Thrown from a handler, MSW
 * sends it as the response, so rules can stop a request from any depth.
 */
export const apiError = (status: number, code: string, message: string, details?: FieldError[]) =>
  HttpResponse.json({ error: message, code, ...(details && { details }) }, { status });

export const notFound = (code: string, message: string) => apiError(404, code, message);

export const businessRule = (code: string, message: string) => apiError(422, code, message);

export const badRequest = (code: string, message: string) => apiError(400, code, message);

export const forbidden = (message = 'Ação não permitida') => apiError(403, 'FORBIDDEN', message);

export const notAuthenticated = () =>
  apiError(401, 'NOT_AUTHENTICATED', 'Faça login para continuar');

/** Required fields missing from a body, as the API's validation (422) reports them. */
export const assertRequired = (body: Record<string, unknown>, fields: string[]) => {
  const details = fields
    .filter((field) => body[field] === undefined || body[field] === '')
    .map((field) => ({ field, message: 'Campo obrigatório' }));
  if (details.length) throw apiError(422, 'VALIDATION_ERROR', 'Erro ao validar os dados', details);
};

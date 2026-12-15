/**
 * Category of a failure, independent of transport. The HTTP layer maps each kind to a status.
 */
export type ErrorKind =
  'bad_request' | 'unauthorized' | 'forbidden' | 'not_found' | 'conflict' | 'business_rule';

/** An expected failure of the domain or application, with a stable machine-readable code. */
export class CustomError extends Error {
  constructor(
    public readonly kind: ErrorKind,
    public readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = 'CustomError';
  }

  static badRequest(code: string, message: string) {
    return new CustomError('bad_request', code, message);
  }

  static unauthorized(code: string, message: string) {
    return new CustomError('unauthorized', code, message);
  }

  static forbidden(message = 'Ação não permitida') {
    return new CustomError('forbidden', 'FORBIDDEN', message);
  }

  static notFound(code: string, message: string) {
    return new CustomError('not_found', code, message);
  }

  static conflict(code: string, message: string) {
    return new CustomError('conflict', code, message);
  }

  /** A request that is well formed but breaks a business rule (out of stock, wrong status…). */
  static businessRule(code: string, message: string) {
    return new CustomError('business_rule', code, message);
  }
}

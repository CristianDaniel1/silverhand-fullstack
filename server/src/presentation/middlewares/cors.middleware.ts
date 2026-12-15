import cors from 'cors';
import type { RequestHandler } from 'express';
import { CustomError } from '../../domain/shared/errors/custom.error.ts';

export class CorsMiddleware {
  /** Allows credentialed requests only from the accepted origins (and from non-browser clients). */
  static create(acceptedOrigins: string[]): RequestHandler {
    return cors({
      origin: (origin, callback) => {
        if (!origin || acceptedOrigins.includes(origin)) return callback(null, true);
        callback(CustomError.forbidden('Origem não permitida'));
      },
      credentials: true,
    });
  }
}

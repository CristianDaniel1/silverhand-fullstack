import type { NextFunction, Request, Response } from 'express';
import { MulterError } from 'multer';
import { ZodError } from 'zod';
import { CustomError, type ErrorKind } from '../../domain/shared/errors/custom.error.ts';
import { Prisma } from '../../generated/prisma/client.ts';
import type { HttpError } from '../shared/interfaces/http-error.interface.ts';

/** Single place where failures become HTTP responses: `{ error, code, details? }`. */
export class ErrorHandlerMiddleware {
  private static readonly STATUS_BY_KIND: Record<ErrorKind, number> = {
    bad_request: 400,
    unauthorized: 401,
    forbidden: 403,
    not_found: 404,
    conflict: 409,
    business_rule: 422,
  };

  private static readonly BODY_PARSER_ERRORS: Record<string, HttpError> = {
    'entity.too.large': {
      status: 413,
      code: 'PAYLOAD_TOO_LARGE',
      message: 'Conteúdo da requisição muito grande',
    },
    'entity.parse.failed': {
      status: 400,
      code: 'INVALID_JSON',
      message: 'JSON inválido no corpo da requisição',
    },
  };

  /** Database constraints that a simultaneous request can break after the use case checked them. */
  private static readonly DATABASE_ERRORS: Record<string, HttpError> = {
    // Unique constraint
    P2002: {
      status: 409,
      code: 'ALREADY_EXISTS',
      message: 'Já existe um registro com esses dados',
    },
    // Foreign key
    P2003: {
      status: 409,
      code: 'RELATED_RECORD',
      message: 'A operação entra em conflito com outro registro',
    },
    // Row to update or delete is gone
    P2025: { status: 404, code: 'NOT_FOUND', message: 'Registro não encontrado' },
  };

  static notFound(req: Request, res: Response) {
    res.status(404).json({ error: 'Rota não encontrada', code: 'ROUTE_NOT_FOUND' });
  }

  static handle(error: unknown, req: Request, res: Response, _next: NextFunction) {
    if (error instanceof CustomError) {
      const status = ErrorHandlerMiddleware.STATUS_BY_KIND[error.kind];
      res.status(status).json({ error: error.message, code: error.code });
      return;
    }

    if (error instanceof ZodError) {
      res.status(422).json({
        error: 'Erro ao validar os dados',
        code: 'VALIDATION_ERROR',
        details: error.issues.map((issue) => ({
          field: issue.path.join('.'),
          message: issue.message,
        })),
      });
      return;
    }

    if (error instanceof MulterError) {
      const isTooLarge = error.code === 'LIMIT_FILE_SIZE';
      res.status(isTooLarge ? 413 : 400).json({
        error: isTooLarge ? 'A imagem pode ter no máximo 2 MB' : 'Envio de arquivo inválido',
        code: isTooLarge ? 'FILE_TOO_LARGE' : 'INVALID_UPLOAD',
      });
      return;
    }

    const knownError =
      ErrorHandlerMiddleware.findBodyParserError(error) ??
      ErrorHandlerMiddleware.findDatabaseError(error);
    if (knownError) {
      res.status(knownError.status).json({ error: knownError.message, code: knownError.code });
      return;
    }

    req.log.error({ err: error }, 'Unhandled error');
    res
      .status(500)
      .json({ error: 'Erro interno, tente novamente mais tarde', code: 'INTERNAL_ERROR' });
  }

  private static findDatabaseError(error: unknown): HttpError | undefined {
    if (!(error instanceof Prisma.PrismaClientKnownRequestError)) return undefined;
    return ErrorHandlerMiddleware.DATABASE_ERRORS[error.code];
  }

  private static findBodyParserError(error: unknown): HttpError | undefined {
    const isObject = typeof error === 'object' && error !== null;
    if (!isObject || !('type' in error) || typeof error.type !== 'string') return undefined;
    return ErrorHandlerMiddleware.BODY_PARSER_ERRORS[error.type];
  }
}

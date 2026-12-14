import { NextFunction, Request, Response } from 'express';
import { CustomError } from '../../shared/errors/custom.error';

interface BodyParserError extends Error {
  type?: string;
}

const BODY_PARSER_ERRORS: Record<string, { status: number; message: string }> =
  {
    'entity.too.large': {
      status: 413,
      message: 'Conteúdo da requisição muito grande',
    },
    'entity.parse.failed': {
      status: 400,
      message: 'JSON inválido no corpo da requisição',
    },
  };

/** Responds with a JSON 404 for routes that do not exist. */
export const notFoundHandler = (req: Request, res: Response) => {
  res.status(404).json({ error: 'Rota não encontrada' });
};

/**
 * Last-resort error handler: maps known errors to their status code and hides
 * unexpected ones behind a generic 500.
 */
export const errorHandler = (
  error: unknown,
  req: Request,
  res: Response,
  // Express identifies error handlers by their four parameters.
  _next: NextFunction
) => {
  if (error instanceof CustomError) {
    res.status(error.statusCode).json({ error: error.message });
    return;
  }

  const bodyParserType = (error as BodyParserError | undefined)?.type;
  const bodyParserError = bodyParserType
    ? BODY_PARSER_ERRORS[bodyParserType]
    : undefined;

  if (bodyParserError) {
    res.status(bodyParserError.status).json({ error: bodyParserError.message });
    return;
  }

  console.error(error);
  res.status(500).json({ error: 'Internal Server Error - Check logs' });
};

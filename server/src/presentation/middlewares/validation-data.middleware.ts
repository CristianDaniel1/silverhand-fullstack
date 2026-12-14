import type { Request, Response, NextFunction } from 'express';
import type { ZodObject } from 'zod';
import { ZodError } from 'zod';
import { CustomError } from '../../shared/errors/custom.error.ts';

type RequestPart = 'body' | 'query' | 'params';

const REQUEST_PARTS: RequestPart[] = ['body', 'query', 'params'];

/**
 * Validates the request against a Zod schema and replaces each validated part
 * (body, query, params) with the parsed result, so unknown fields are stripped
 * and coercions are applied before the request reaches the controller.
 *
 * @param schema - Object schema with optional `body`, `query` and `params` keys.
 */
export const validateData =
  (schema: ZodObject) => async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed: Partial<Record<RequestPart, unknown>> = await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });

      for (const part of REQUEST_PARTS) {
        if (!(part in parsed)) continue;

        // `req.query` is a getter in Express 5, so it is redefined instead of assigned.
        Object.defineProperty(req, part, {
          value: parsed[part],
          writable: true,
          enumerable: true,
          configurable: true,
        });
      }

      return next();
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(422).json({
          message: CustomError.unprocessableEntity('Erro ao validar os dados').message,
          errors: error.issues.map((issue) => issue.message),
        });
      }

      return next(error);
    }
  };

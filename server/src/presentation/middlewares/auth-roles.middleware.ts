import type { NextFunction, Request, Response } from 'express';
import { CustomError } from '../../domain/shared/errors/custom.error.ts';

export class AuthRolesMiddleware {
  /** Must run after AuthMiddleware.validateJWT. */
  static requireAdmin(req: Request, res: Response, next: NextFunction) {
    if (!req.user?.isAdmin) throw CustomError.forbidden('Apenas administradores podem fazer isso');
    next();
  }
}

import type { NextFunction, Request, Response } from 'express';
import type { Role } from '../../domain/entities/user.entity.ts';

export class AuthRolesMiddleware {
  static authorizeRoles(...allowedRoles: Role[]) {
    return (req: Request, res: Response, next: NextFunction) => {
      const user = req.user;

      if (!user) {
        return res.status(401).json({ error: 'Unauthorized - No user' });
      }

      if (!allowedRoles.includes(user.role)) {
        return res.status(403).json({ error: 'Acesso negado' });
      }

      next();
    };
  }
}

import type { UserEntity } from '../../domain/users/entities/user.entity.ts';

declare global {
  namespace Express {
    interface Request {
      /** Set by AuthMiddleware.validateJWT on authenticated routes. */
      user?: UserEntity;
    }
  }
}

export {};

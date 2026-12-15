import { Router } from 'express';
import type { AuthMiddleware } from '../middlewares/auth.middleware.ts';
import type { RateLimitMiddleware } from '../middlewares/rate-limit.middleware.ts';
import type { AuthController } from './auth.controller.ts';

export class AuthRoutes {
  constructor(
    private readonly controller: AuthController,
    private readonly authMiddleware: AuthMiddleware,
    private readonly rateLimit: RateLimitMiddleware,
  ) {}

  get routes(): Router {
    const router = Router();
    const { controller, authMiddleware, rateLimit } = this;

    router.post('/register', [rateLimit.auth], controller.registerUser);
    router.post('/login', [rateLimit.auth], controller.loginUser);
    router.post('/refresh', [rateLimit.auth], controller.refreshSession);
    // Logout must work even with an expired or invalid token.
    router.post('/logout', controller.logout);
    router.get('/check', [authMiddleware.validateJWT], controller.checkAuth);

    router.post(
      '/request-password-reset',
      [rateLimit.passwordReset],
      controller.requestPasswordReset,
    );
    router.post('/reset-password', [rateLimit.passwordReset], controller.resetPassword);

    return router;
  }
}

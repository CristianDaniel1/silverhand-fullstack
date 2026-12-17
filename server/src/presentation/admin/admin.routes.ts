import { Router } from 'express';
import { AuthRolesMiddleware } from '../middlewares/auth-roles.middleware.ts';
import type { AdminController } from './admin.controller.ts';

/** Mounted behind AuthMiddleware.validateJWT. Everything here is for admins. */
export class AdminRoutes {
  constructor(private readonly controller: AdminController) {}

  get routes(): Router {
    const router = Router();

    router.use(AuthRolesMiddleware.requireAdmin);
    router.get('/summary', this.controller.getSummary);

    return router;
  }
}

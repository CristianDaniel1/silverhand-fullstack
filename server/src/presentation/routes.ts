import { Router } from 'express';
import type { AuthMiddleware } from './middlewares/auth.middleware.ts';
import { API_PREFIX } from './shared/constants/api.constants.ts';
import type { AppRouteModules } from './shared/interfaces/app-route-modules.interface.ts';

export class AppRoutes {
  constructor(
    private readonly modules: AppRouteModules,
    private readonly authMiddleware: AuthMiddleware,
  ) {}

  get routes(): Router {
    const router = Router();
    const { modules } = this;
    const { validateJWT } = this.authMiddleware;

    router.use(`${API_PREFIX}/auth`, modules.auth.routes);
    router.use(`${API_PREFIX}/instruments/:instrumentId/reviews`, modules.reviews.routes);
    router.use(`${API_PREFIX}/instruments`, modules.instruments.routes);

    router.use(`${API_PREFIX}/users`, [validateJWT], modules.users.routes);
    router.use(`${API_PREFIX}/cart`, [validateJWT], modules.cart.routes);
    router.use(`${API_PREFIX}/orders`, [validateJWT], modules.orders.routes);
    router.use(`${API_PREFIX}/reviews`, [validateJWT], modules.reviews.userRoutes);
    router.use(`${API_PREFIX}/admin`, [validateJWT], modules.admin.routes);

    return router;
  }
}

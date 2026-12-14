import { Router } from 'express';
import { InstrumentRoutes } from './instruments/routes.ts';
import { AuthRoutes } from './auth/routes.ts';
import { UserRoutes } from './users/routes.ts';
import { AuthMiddleWare } from './middlewares/auth.middleware.ts';
import { CartRoutes } from './carts/routes.ts';
import { OrderRoutes } from './orders/routes.ts';
import { API_PREFIX } from './api-prefix.ts';

export class AppRoutes {
  static get routes(): Router {
    const router = Router();
    const endpoint = API_PREFIX;

    router.use(`${endpoint}/instruments`, InstrumentRoutes.routes);
    router.use(`${endpoint}/auth`, AuthRoutes.routes);

    router.use(`${endpoint}/users`, [AuthMiddleWare.validateJWT], UserRoutes.routes);
    router.use(`${endpoint}/cart`, [AuthMiddleWare.validateJWT], CartRoutes.routes);

    router.use(`${endpoint}/orders`, [AuthMiddleWare.validateJWT], OrderRoutes.routes);

    return router;
  }
}

import { Router } from 'express';
import { InstrumentRoutes } from './instruments/routes';
import { AuthRoutes } from './auth/routes';
import { UserRoutes } from './users/routes';
import { AuthMiddleWare } from './middlewares/auth.middleware';
import { CartRoutes } from './carts/routes';
import { OrderRoutes } from './orders/routes';
import { API_PREFIX } from './api-prefix';

export class AppRoutes {
  static get routes(): Router {
    const router = Router();
    const endpoint = API_PREFIX;

    router.use(`${endpoint}/instruments`, InstrumentRoutes.routes);
    router.use(`${endpoint}/auth`, AuthRoutes.routes);

    router.use(
      `${endpoint}/users`,
      [AuthMiddleWare.validateJWT],
      UserRoutes.routes
    );
    router.use(
      `${endpoint}/cart`,
      [AuthMiddleWare.validateJWT],
      CartRoutes.routes
    );

    router.use(
      `${endpoint}/orders`,
      [AuthMiddleWare.validateJWT],
      OrderRoutes.routes
    );

    return router;
  }
}

import { Router } from 'express';
import { AuthRolesMiddleware } from '../middlewares/auth-roles.middleware.ts';
import type { RateLimitMiddleware } from '../middlewares/rate-limit.middleware.ts';
import type { OrdersController } from './orders.controller.ts';

/** Mounted behind AuthMiddleware.validateJWT. Orders are visible to their owner and admins. */
export class OrderRoutes {
  constructor(
    private readonly controller: OrdersController,
    private readonly rateLimit: RateLimitMiddleware,
  ) {}

  get routes(): Router {
    const router = Router();
    const { controller } = this;
    const { requireAdmin } = AuthRolesMiddleware;

    router.get('/quote', controller.quoteOrder);
    router.post('/', [this.rateLimit.payment], controller.createOrder);
    router.get('/mine', controller.getOrdersOfUser);
    router.get('/', [requireAdmin], controller.getOrders);
    router.get('/:id', controller.getOrder);
    router.post('/:id/payment/pix/confirm', controller.confirmPixPayment);
    router.post('/:id/payment/card', [this.rateLimit.payment], controller.payOrderWithCard);
    router.post('/:id/cancel', controller.cancelOrder);
    router.patch('/:id/status', [requireAdmin], controller.updateOrderStatus);

    return router;
  }
}

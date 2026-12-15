import { Router } from 'express';
import type { CartsController } from './carts.controller.ts';

/** Mounted behind AuthMiddleware.validateJWT: each user only reaches their own cart. */
export class CartRoutes {
  constructor(private readonly controller: CartsController) {}

  get routes(): Router {
    const router = Router();
    const { controller } = this;

    router.get('/', controller.getCart);
    router.post('/items', controller.addToCart);
    router.patch('/items/:id', controller.updateCartItem);
    router.delete('/items/:id', controller.deleteCartItem);
    router.delete('/', controller.clearCart);

    return router;
  }
}

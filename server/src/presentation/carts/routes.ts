import { Router } from 'express';
import { CartDatasourceImpl } from '../../infrastructure/datasources/cart.datasource.impl.ts';
import { CartRepositoryImpl } from '../../infrastructure/repositories/cart.repository.impl.ts';
import { CartController } from './controller.ts';
import { CartItemDatasourceImpl } from '../../infrastructure/datasources/cart-item.datasource.impl.ts';
import { CartItemRepositoryImpl } from '../../infrastructure/repositories/cart-item.repository.impl.ts';
import { validateData } from '../middlewares/validation-data.middleware.ts';
import { CartItemSchema } from './schemas/cart-item.validator.ts';
import { IdSchema } from '../../shared/schemas/id-number.validator.ts';
import { UpdateItemSchema } from './schemas/update-item.validator.ts';

export class CartRoutes {
  static get routes(): Router {
    const router = Router();

    const cartDatasource = new CartDatasourceImpl();
    const cartRepository = new CartRepositoryImpl(cartDatasource);

    const cartItemDatasource = new CartItemDatasourceImpl();
    const cartItemRepository = new CartItemRepositoryImpl(cartItemDatasource);

    const controller = new CartController(cartRepository, cartItemRepository);

    router.get('/', controller.getCartItems);
    router.post('/items', [validateData(CartItemSchema)], controller.createCartItem);
    router.put(
      '/items/:id',
      [validateData(IdSchema), validateData(UpdateItemSchema)],
      controller.updateCartItem,
    );
    router.delete('/items/:id', [validateData(IdSchema)], controller.deleteCartItem);
    router.delete('/', controller.deleteCart);

    return router;
  }
}

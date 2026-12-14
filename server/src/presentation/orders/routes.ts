import { Router } from 'express';
import { OrderDatasourceImpl } from '../../infrastructure/datasources/order.datasource.impl.ts';
import { OrderRepositoryImpl } from '../../infrastructure/repositories/order.repository.impl.ts';
import { OrderController } from './controller.ts';
import { CartDatasourceImpl } from '../../infrastructure/datasources/cart.datasource.impl.ts';
import { CartRepositoryImpl } from '../../infrastructure/repositories/cart.repository.impl.ts';
import { AuthRolesMiddleware } from '../middlewares/auth-roles.middleware.ts';
import { Role } from '../../domain/entities/user.entity.ts';

export class OrderRoutes {
  static get routes(): Router {
    const router = Router();

    const cartDatasource = new CartDatasourceImpl();
    const cartRepository = new CartRepositoryImpl(cartDatasource);
    const datasource = new OrderDatasourceImpl();
    const orderRepository = new OrderRepositoryImpl(datasource);

    const controller = new OrderController(orderRepository, cartRepository);

    router.post('/user', controller.createOrder);
    router.get('/user', controller.getOrdersByUserId);
    router.get('/', AuthRolesMiddleware.authorizeRoles(Role.ADMIN), controller.getAllOrders);

    return router;
  }
}

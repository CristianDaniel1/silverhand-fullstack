import { Router } from 'express';
import { UserController } from './controller.ts';
import { validateData } from '../middlewares/validation-data.middleware.ts';

import { UserDatasourceImpl } from '../../infrastructure/datasources/user.datasource.impl.ts';
import { UserRepositoryImpl } from '../../infrastructure/repositories/user.repository.impl.ts';
import { UuidSchema } from '../../shared/schemas/uuid.validator.ts';
import { UpdateUserSchema } from './schemas/update-user.validator.ts';
import { AuthRolesMiddleware } from '../middlewares/auth-roles.middleware.ts';
import { Role } from '../../domain/entities/user.entity.ts';
import { UserSchema } from './schemas/user.validator.ts';

export class UserRoutes {
  static get routes(): Router {
    const router = Router();

    const datasource = new UserDatasourceImpl();
    const userRepository = new UserRepositoryImpl(datasource);

    const controller = new UserController(userRepository);

    router.get('/:id', [validateData(UuidSchema)], controller.getUserById);

    router.get('/', [AuthRolesMiddleware.authorizeRoles(Role.ADMIN)], controller.getUsers);

    router.post(
      '/',
      [AuthRolesMiddleware.authorizeRoles(Role.ADMIN), validateData(UserSchema)],
      controller.createUser,
    );

    router.put('/:id', [validateData(UpdateUserSchema)], controller.updateUser);

    router.delete('/:id', [validateData(UuidSchema)], controller.deleteUser);

    return router;
  }
}

import { Router } from 'express';
import { AuthRolesMiddleware } from '../middlewares/auth-roles.middleware.ts';
import { UploadMiddleware } from '../middlewares/upload.middleware.ts';
import type { UsersController } from './users.controller.ts';

/** Mounted behind AuthMiddleware.validateJWT: every route needs a signed-in user. */
export class UserRoutes {
  constructor(private readonly controller: UsersController) {}

  get routes(): Router {
    const router = Router();
    const { controller } = this;
    const { requireAdmin } = AuthRolesMiddleware;

    router.get('/', [requireAdmin], controller.getUsers);
    router.post('/', [requireAdmin], controller.createUser);
    router.get('/:id', controller.getUser);
    router.put('/:id', controller.updateUser);
    router.patch('/:id/password', controller.changePassword);
    router.put(
      '/:id/profile-picture',
      [UploadMiddleware.singleImage()],
      controller.updateProfilePicture,
    );
    router.patch('/:id/role', [requireAdmin], controller.changeUserRole);
    router.delete('/:id', controller.deleteUser);

    return router;
  }
}

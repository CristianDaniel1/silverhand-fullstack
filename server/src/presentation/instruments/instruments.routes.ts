import { Router } from 'express';
import type { AuthMiddleware } from '../middlewares/auth.middleware.ts';
import { AuthRolesMiddleware } from '../middlewares/auth-roles.middleware.ts';
import { UploadMiddleware } from '../middlewares/upload.middleware.ts';
import type { InstrumentsController } from './instruments.controller.ts';

/** Browsing is public; managing the catalog is for admins. */
export class InstrumentRoutes {
  constructor(
    private readonly controller: InstrumentsController,
    private readonly authMiddleware: AuthMiddleware,
  ) {}

  get routes(): Router {
    const router = Router();
    const { controller } = this;
    const adminOnly = [this.authMiddleware.validateJWT, AuthRolesMiddleware.requireAdmin];

    const { identifyUser } = this.authMiddleware;

    router.get('/', [identifyUser], controller.getInstruments);
    router.get('/facets', controller.getCatalogFacets);
    router.get('/:idOrSlug', [identifyUser], controller.getInstrument);

    router.post('/', adminOnly, controller.createInstrument);
    router.put('/:id', adminOnly, controller.updateInstrument);
    router.post(
      '/:id/images',
      [...adminOnly, UploadMiddleware.singleImage()],
      controller.addInstrumentImage,
    );
    router.delete('/:id/images/:imageId', adminOnly, controller.removeInstrumentImage);
    router.delete('/:id', adminOnly, controller.archiveInstrument);
    router.post('/:id/restore', adminOnly, controller.restoreInstrument);

    return router;
  }
}

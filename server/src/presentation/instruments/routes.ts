import { Router } from 'express';
import { InstrumentController } from './controller.ts';
import { validateData } from '../middlewares/validation-data.middleware.ts';
import { InstrumentSchema } from './schemas/instrument.validator.ts';
import { UpdateInstrumentSchema } from './schemas/update-instrument.validator.ts';
import { IdSchema } from '../../shared/schemas/id-number.validator.ts';
import { InstrumentDatasourceImpl } from '../../infrastructure/datasources/instrument.datasource.impl.ts';
import { InstrumentRepositoryImpl } from '../../infrastructure/repositories/instrument.repository.impl.ts';
import { PaginationSchema } from './schemas/pagination.validator.ts';
import { AuthRolesMiddleware } from '../middlewares/auth-roles.middleware.ts';
import { Role } from '../../domain/entities/user.entity.ts';
import { AuthMiddleWare } from '../middlewares/auth.middleware.ts';

export class InstrumentRoutes {
  static get routes(): Router {
    const router = Router();

    const datasource = new InstrumentDatasourceImpl();
    const instrumentRepository = new InstrumentRepositoryImpl(datasource);

    const controller = new InstrumentController(instrumentRepository);

    router.get('/:id', [validateData(IdSchema)], controller.getInstrumentById);

    router.get('/', [validateData(PaginationSchema)], controller.getInstruments);

    router.post(
      '/',
      [
        AuthMiddleWare.validateJWT,
        AuthRolesMiddleware.authorizeRoles(Role.ADMIN),
        validateData(InstrumentSchema),
      ],
      controller.createInstrument,
    );

    router.put(
      '/:id',
      [
        AuthMiddleWare.validateJWT,
        AuthRolesMiddleware.authorizeRoles(Role.ADMIN),
        validateData(UpdateInstrumentSchema),
      ],
      controller.updateInstrument,
    );

    router.delete(
      '/:id',
      [
        AuthMiddleWare.validateJWT,
        AuthRolesMiddleware.authorizeRoles(Role.ADMIN),
        validateData(IdSchema),
      ],
      controller.deleteInstrument,
    );

    return router;
  }
}

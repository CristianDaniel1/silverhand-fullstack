import { Router } from 'express';
import swaggerUi from 'swagger-ui-express';
import { adminDocs } from '../../admin/admin.docs.ts';
import { authDocs } from '../../auth/auth.docs.ts';
import { cartDocs } from '../../carts/carts.docs.ts';
import { instrumentDocs } from '../../instruments/instruments.docs.ts';
import { orderDocs } from '../../orders/orders.docs.ts';
import { reviewDocs, userReviewDocs } from '../../reviews/reviews.docs.ts';
import { userDocs } from '../../users/users.docs.ts';
import { API_PREFIX } from '../constants/api.constants.ts';
import { OpenApiDocument } from './openapi.document.ts';

/** Swagger UI at /docs and the raw document at /docs/openapi.json. */
export class DocsRoutes {
  get routes(): Router {
    const router = Router();
    const document = OpenApiDocument.create(API_PREFIX, [
      authDocs,
      userDocs,
      instrumentDocs,
      reviewDocs,
      userReviewDocs,
      cartDocs,
      orderDocs,
      adminDocs,
    ]);

    router.get('/openapi.json', (req, res) => {
      res.json(document);
    });
    router.use(
      '/',
      swaggerUi.serve,
      swaggerUi.setup(document, { customSiteTitle: 'SilverHand API' }),
    );

    return router;
  }
}

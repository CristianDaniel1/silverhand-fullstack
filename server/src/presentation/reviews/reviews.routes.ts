import { Router } from 'express';
import type { AuthMiddleware } from '../middlewares/auth.middleware.ts';
import type { ReviewsController } from './reviews.controller.ts';

/**
 * Mounted under /instruments/:instrumentId/reviews. Reading is public; each signed-in
 * customer manages only their own review, through /me.
 */
export class ReviewRoutes {
  constructor(
    private readonly controller: ReviewsController,
    private readonly authMiddleware: AuthMiddleware,
  ) {}

  get routes(): Router {
    const router = Router({ mergeParams: true });
    const { controller } = this;
    const { validateJWT } = this.authMiddleware;

    router.get('/', controller.getInstrumentReviews);
    router.get('/me', [validateJWT], controller.getMyReview);
    router.put('/me', [validateJWT], controller.saveReview);
    router.delete('/me', [validateJWT], controller.deleteReview);

    return router;
  }

  /** Mounted under /reviews behind AuthMiddleware.validateJWT: the user's own reviews. */
  get userRoutes(): Router {
    const router = Router();
    router.get('/mine', this.controller.getReviewsOfUser);
    return router;
  }
}

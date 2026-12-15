import { Router } from 'express';
import type { HealthController } from './health.controller.ts';

export class HealthRoutes {
  constructor(private readonly controller: HealthController) {}

  get routes(): Router {
    const router = Router();
    router.get('/', this.controller.check);
    return router;
  }
}

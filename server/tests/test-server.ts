import { AppRoutes } from './../src/presentation/routes.ts';
import { PORT } from './../src/config/envs.ts';
import { Server } from '../src/presentation/server.ts';

export const testServer = new Server({
  port: PORT,
  routes: AppRoutes.routes,
});

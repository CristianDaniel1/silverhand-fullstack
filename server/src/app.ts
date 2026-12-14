import { PORT, PUBLIC_PATH } from './config/envs.ts';
import { AppRoutes } from './presentation/routes.ts';
import { Server } from './presentation/server.ts';

(async () => {
  main();
})();

function main() {
  const server = new Server({
    port: PORT,
    publicPath: PUBLIC_PATH,
    routes: AppRoutes.routes,
  });

  server.start();
}

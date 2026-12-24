import { envs } from './config/envs.ts';
import { AppContainer } from './main/app.container.ts';

/** Time the running requests get to finish before the process is forced to exit. */
const SHUTDOWN_TIMEOUT_MS = 10_000;

const main = () => {
  const { server, prisma, logger, expirePendingOrdersJob } = new AppContainer(envs);

  server.start(() => {
    logger.info(`API listening on http://localhost:${envs.PORT}/api/v1`);
    if (envs.NODE_ENV !== 'production') logger.info(`Docs on http://localhost:${envs.PORT}/docs`);
  });

  expirePendingOrdersJob.start();

  /** Stops accepting requests, lets the running ones finish, then closes the database pool. */
  const shutdown = (signal: string) => {
    logger.info(`${signal} received, shutting down`);
    expirePendingOrdersJob.stop();

    const forceExit = setTimeout(() => process.exit(1), SHUTDOWN_TIMEOUT_MS);
    forceExit.unref();

    server.close(async () => {
      await prisma.$disconnect();
      process.exit(0);
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
};

main();

import type { Server as HttpServer } from 'node:http';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import express from 'express';
import helmet from 'helmet';
import { pinoHttp } from 'pino-http';
import { CorsMiddleware } from './middlewares/cors.middleware.ts';
import { ErrorHandlerMiddleware } from './middlewares/error-handler.middleware.ts';
import { JSON_BODY_LIMIT, UPLOADS_MAX_AGE } from './shared/constants/api.constants.ts';
import type { ServerOptions } from './shared/interfaces/server-options.interface.ts';

export class Server {
  public readonly app = express();
  private serverListener?: HttpServer;

  constructor(private readonly options: ServerOptions) {
    this.configure();
  }

  start(onListening?: () => void) {
    this.serverListener = this.app.listen(this.options.port, onListening);
  }

  /** Stops accepting requests and calls `onClosed` once the running ones finish. */
  close(onClosed: () => void) {
    if (!this.serverListener) return onClosed();
    this.serverListener.close(onClosed);
  }

  private configure() {
    const { logger, acceptedOrigins, routes, healthRoutes, docsRoutes, uploads } = this.options;

    this.app.set('trust proxy', 1);
    this.app.use(pinoHttp({ logger, autoLogging: { ignore: (req) => req.url === '/health' } }));
    // Images served from this API are shown on the store's origin.
    this.app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
    this.app.use(CorsMiddleware.create(acceptedOrigins));
    this.app.use(express.json({ limit: JSON_BODY_LIMIT }));
    this.app.use(compression());
    this.app.use(cookieParser());

    this.app.use('/health', healthRoutes);
    if (uploads) {
      this.app.use(uploads.route, express.static(uploads.directory, { maxAge: UPLOADS_MAX_AGE }));
    }
    this.app.use(routes);
    if (docsRoutes) this.app.use('/docs', docsRoutes);

    this.app.use(ErrorHandlerMiddleware.notFound);
    this.app.use(ErrorHandlerMiddleware.handle);
  }
}

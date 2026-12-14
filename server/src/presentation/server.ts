import type { Server as HttpServer } from 'node:http';
import type { Router } from 'express';
import express from 'express';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import { corsMiddleware } from './middlewares/cors.middleware.ts';
import { errorHandler, notFoundHandler } from './middlewares/error-handler.middleware.ts';
import { API_PREFIX } from './api-prefix.ts';

/** Default JSON body limit for every endpoint. */
const JSON_BODY_LIMIT = '100kb';

/**
 * Profile pictures are still sent as base64 JSON; this larger limit applies only
 * to the users endpoints until multipart upload replaces it.
 */
const PROFILE_PICTURE_BODY_LIMIT = '3mb';

interface Options {
  port: number;
  publicPath?: string;
  routes: Router;
}

export class Server {
  public readonly app = express();
  private readonly port: number;
  private readonly publicPath: string;
  private readonly routes: Router;
  private serverListener?: HttpServer;

  constructor(options: Options) {
    const { port, routes, publicPath = 'public' } = options;

    this.port = port;
    this.publicPath = publicPath;
    this.routes = routes;

    this.configure();
  }

  private configure() {
    this.app.use(helmet());
    this.app.use(corsMiddleware());

    // The first JSON parser that runs marks the body as parsed, so the larger
    // limit must be registered before the default one.
    this.app.use(`${API_PREFIX}/users`, express.json({ limit: PROFILE_PICTURE_BODY_LIMIT }));
    this.app.use(express.json({ limit: JSON_BODY_LIMIT }));
    this.app.use(express.urlencoded({ extended: true, limit: JSON_BODY_LIMIT }));

    this.app.use(compression());
    this.app.use(cookieParser());

    this.app.use(this.routes);

    this.app.use(notFoundHandler);
    this.app.use(errorHandler);
  }

  async start() {
    this.serverListener = this.app.listen(this.port, () => {
      console.log(`Server listening on port ${this.port}`);
    });
  }

  public close() {
    this.serverListener?.close();
  }
}

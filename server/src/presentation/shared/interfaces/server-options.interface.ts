import type { Router } from 'express';
import type { Logger } from 'pino';

export interface UploadsOptions {
  directory: string;
  /** URL path that serves the files, such as /uploads. */
  route: string;
}

export interface ServerOptions {
  port: number;
  logger: Logger;
  acceptedOrigins: string[];
  routes: Router;
  healthRoutes: Router;
  /** Swagger UI and OpenAPI document; omitted in production. */
  docsRoutes?: Router;
  /** Locally stored uploads (when Cloudinary is not configured). */
  uploads?: UploadsOptions;
}

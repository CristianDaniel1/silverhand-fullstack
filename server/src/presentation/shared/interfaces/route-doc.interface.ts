import type { ZodObject, ZodType } from 'zod';

export type HttpMethod = 'get' | 'post' | 'put' | 'patch' | 'delete';

/** Who may call a route: anyone, any signed-in user or only admins. */
export type RouteAccess = 'public' | 'user' | 'admin';

export interface ResponseDoc {
  description: string;
  schema?: ZodType;
}

export interface FileUploadDoc {
  field: string;
  description: string;
}

/** OpenAPI description of one route, written next to the module's routes. */
export interface RouteDoc {
  method: HttpMethod;
  /** Express-style path relative to the module, such as "/:id". */
  path: string;
  summary: string;
  description?: string;
  access: RouteAccess;
  body?: ZodType;
  query?: ZodObject;
  params?: ZodObject;
  /** Multipart upload of a single file. */
  file?: FileUploadDoc;
  responses: Record<number, ResponseDoc>;
}

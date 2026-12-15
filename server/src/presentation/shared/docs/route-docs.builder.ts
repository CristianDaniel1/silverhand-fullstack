import { z } from 'zod';
import type { ZodOpenApiOperationObject, ZodOpenApiPathsObject } from 'zod-openapi';
import type { RouteDoc } from '../interfaces/route-doc.interface.ts';
import { ErrorResponseSchema } from '../schemas/error-response.schema.ts';

/** Collects the OpenAPI operations of one route module (such as /auth). */
export class RouteDocsBuilder {
  private readonly routes: RouteDoc[] = [];

  constructor(
    private readonly basePath: string,
    private readonly tag: string,
  ) {}

  private static toOpenApiPath(path: string): string {
    return path.replace(/:(\w+)/g, '{$1}').replace(/\/$/, '') || '/';
  }

  private static errorResponse(description: string) {
    return { description, content: { 'application/json': { schema: ErrorResponseSchema } } };
  }

  add(route: RouteDoc): this {
    this.routes.push(route);
    return this;
  }

  /** @param prefix - API prefix the module is mounted under, such as /api/v1. */
  toPaths(prefix: string): ZodOpenApiPathsObject {
    const paths: ZodOpenApiPathsObject = {};

    for (const route of this.routes) {
      const path = RouteDocsBuilder.toOpenApiPath(`${prefix}${this.basePath}${route.path}`);
      paths[path] = { ...paths[path], [route.method]: this.toOperation(route) };
    }

    return paths;
  }

  private toOperation(route: RouteDoc): ZodOpenApiOperationObject {
    const { body, query, params, file, access } = route;
    const isProtected = access !== 'public';
    const responses: ZodOpenApiOperationObject['responses'] = Object.fromEntries(
      Object.entries(route.responses).map(([status, response]) => [
        status,
        {
          description: response.description,
          ...(response.schema && { content: { 'application/json': { schema: response.schema } } }),
        },
      ]),
    );

    if (body || query || params || file) {
      responses['422'] ??= RouteDocsBuilder.errorResponse('Dados inválidos');
    }
    if (isProtected) responses['401'] ??= RouteDocsBuilder.errorResponse('Não autenticado');
    if (access === 'admin') {
      responses['403'] ??= RouteDocsBuilder.errorResponse('Apenas administradores');
    }

    return {
      tags: [this.tag],
      summary: route.summary,
      ...(route.description && { description: route.description }),
      ...(isProtected && { security: [{ cookieAuth: [] }] }),
      requestParams: { ...(query && { query }), ...(params && { path: params }) },
      ...this.toRequestBody(route),
      responses,
    };
  }

  private toRequestBody({ body, file }: RouteDoc): Partial<ZodOpenApiOperationObject> {
    if (file) {
      const fileSchema = z.string().meta({ format: 'binary', description: file.description });
      const schema = z.object({ [file.field]: fileSchema });
      return { requestBody: { content: { 'multipart/form-data': { schema } } } };
    }

    if (body) return { requestBody: { content: { 'application/json': { schema: body } } } };
    return {};
  }
}

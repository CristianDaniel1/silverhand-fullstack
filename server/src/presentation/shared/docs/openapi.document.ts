import { createDocument } from 'zod-openapi';
import type { RouteDocsBuilder } from './route-docs.builder.ts';

/** OpenAPI 3.1 document of the API, assembled from the docs of each route module. */
export class OpenApiDocument {
  static create(prefix: string, modules: RouteDocsBuilder[]) {
    const paths = Object.assign({}, ...modules.map((module) => module.toPaths(prefix)));

    return createDocument({
      openapi: '3.1.0',
      info: {
        title: 'SilverHand API',
        version: '1.0.0',
        description:
          'API do SilverHand, e-commerce de instrumentos de corda. Pagamentos são simulados: nenhum valor real é cobrado.',
      },
      components: {
        securitySchemes: {
          cookieAuth: { type: 'apiKey', in: 'cookie', name: 'access_token' },
        },
      },
      paths,
    });
  }
}

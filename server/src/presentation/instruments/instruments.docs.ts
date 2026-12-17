import { RouteDocsBuilder } from '../shared/docs/route-docs.builder.ts';
import { IdNumberParamsSchema } from '../shared/schemas/id-number.validator.ts';
import { CatalogFacetsResponseSchema } from './schemas/catalog-facets-response.schema.ts';
import { CreateInstrumentSchema } from './schemas/create-instrument.validator.ts';
import { GetInstrumentsQuerySchema } from './schemas/get-instruments.validator.ts';
import {
  IdOrSlugParamsSchema,
  InstrumentImageParamsSchema,
} from './schemas/instrument-params.validator.ts';
import {
  InstrumentPageResponseSchema,
  InstrumentResponseSchema,
} from './schemas/instrument-response.schema.ts';
import { UpdateInstrumentSchema } from './schemas/update-instrument.validator.ts';

export const instrumentDocs = new RouteDocsBuilder('/instruments', 'Catálogo')
  .add({
    method: 'get',
    path: '/',
    summary:
      'Lista instrumentos com filtros, busca, ordenação e paginação (admin também vê arquivados)',
    access: 'public',
    query: GetInstrumentsQuerySchema,
    responses: {
      200: { description: 'Página de instrumentos', schema: InstrumentPageResponseSchema },
    },
  })
  .add({
    method: 'get',
    path: '/facets',
    summary: 'Marcas e faixa de preço do catálogo, para os filtros',
    access: 'public',
    responses: { 200: { description: 'Facetas do catálogo', schema: CatalogFacetsResponseSchema } },
  })
  .add({
    method: 'get',
    path: '/:idOrSlug',
    summary: 'Detalhes de um instrumento pelo id ou slug (arquivados só para admin)',
    access: 'public',
    params: IdOrSlugParamsSchema,
    responses: {
      200: { description: 'Instrumento', schema: InstrumentResponseSchema },
      404: { description: 'Não encontrado' },
    },
  })
  .add({
    method: 'post',
    path: '/',
    summary: 'Cadastra um instrumento (admin)',
    access: 'admin',
    body: CreateInstrumentSchema,
    responses: {
      201: { description: 'Instrumento criado', schema: InstrumentResponseSchema },
      409: { description: 'Nome já existe' },
    },
  })
  .add({
    method: 'put',
    path: '/:id',
    summary: 'Atualiza um instrumento (admin)',
    access: 'admin',
    params: IdNumberParamsSchema,
    body: UpdateInstrumentSchema,
    responses: { 200: { description: 'Instrumento atualizado', schema: InstrumentResponseSchema } },
  })
  .add({
    method: 'post',
    path: '/:id/images',
    summary: 'Adiciona uma imagem à galeria (admin)',
    access: 'admin',
    params: IdNumberParamsSchema,
    file: { field: 'image', description: 'Imagem PNG, JPEG ou WEBP' },
    responses: { 201: { description: 'Imagem adicionada', schema: InstrumentResponseSchema } },
  })
  .add({
    method: 'delete',
    path: '/:id/images/:imageId',
    summary: 'Remove uma imagem da galeria (admin)',
    access: 'admin',
    params: InstrumentImageParamsSchema,
    responses: {
      200: { description: 'Imagem removida', schema: InstrumentResponseSchema },
      404: { description: 'Instrumento ou imagem não encontrados' },
    },
  })
  .add({
    method: 'delete',
    path: '/:id',
    summary: 'Arquiva um instrumento (sai do catálogo, continua nos pedidos) (admin)',
    access: 'admin',
    params: IdNumberParamsSchema,
    responses: { 200: { description: 'Instrumento arquivado', schema: InstrumentResponseSchema } },
  })
  .add({
    method: 'post',
    path: '/:id/restore',
    summary: 'Volta um instrumento arquivado ao catálogo (admin)',
    access: 'admin',
    params: IdNumberParamsSchema,
    responses: {
      200: { description: 'Instrumento restaurado', schema: InstrumentResponseSchema },
    },
  });

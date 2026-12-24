import { RouteDocsBuilder } from '../shared/docs/route-docs.builder.ts';
import { PaginationQuerySchema } from '../shared/schemas/pagination.validator.ts';
import { ReviewParamsSchema } from './schemas/review-params.validator.ts';
import {
  AuthoredReviewPageResponseSchema,
  InstrumentReviewsResponseSchema,
  MyReviewResponseSchema,
  ReviewResponseSchema,
} from './schemas/review-response.schema.ts';
import { SaveReviewSchema } from './schemas/save-review.validator.ts';

export const reviewDocs = new RouteDocsBuilder('/instruments/:instrumentId/reviews', 'Avaliações')
  .add({
    method: 'get',
    path: '/',
    summary: 'Avaliações do instrumento (mais recentes primeiro) e o resumo das notas',
    access: 'public',
    params: ReviewParamsSchema,
    query: PaginationQuerySchema,
    responses: {
      200: {
        description: 'Resumo e página de avaliações',
        schema: InstrumentReviewsResponseSchema,
      },
      404: { description: 'Instrumento não encontrado' },
    },
  })
  .add({
    method: 'get',
    path: '/me',
    summary: 'Avaliação do usuário e se ele pode avaliar (comprou o instrumento)',
    access: 'user',
    params: ReviewParamsSchema,
    responses: { 200: { description: 'Situação do usuário', schema: MyReviewResponseSchema } },
  })
  .add({
    method: 'put',
    path: '/me',
    summary: 'Cria ou edita a avaliação do usuário',
    description:
      'Só quem tem um pedido pago, enviado ou entregue com o instrumento pode avaliar. Cada cliente tem uma avaliação por instrumento: enviar de novo edita a existente.',
    access: 'user',
    params: ReviewParamsSchema,
    body: SaveReviewSchema,
    responses: {
      200: { description: 'Avaliação editada', schema: ReviewResponseSchema },
      201: { description: 'Avaliação criada', schema: ReviewResponseSchema },
      404: { description: 'Instrumento não encontrado' },
      422: { description: 'Nota inválida ou o usuário não comprou o instrumento' },
    },
  })
  .add({
    method: 'delete',
    path: '/me',
    summary: 'Exclui a avaliação do usuário',
    access: 'user',
    params: ReviewParamsSchema,
    responses: {
      204: { description: 'Avaliação excluída' },
      404: { description: 'O usuário não avaliou o instrumento' },
    },
  });

export const userReviewDocs = new RouteDocsBuilder('/reviews', 'Avaliações').add({
  method: 'get',
  path: '/mine',
  summary: 'Avaliações escritas pelo usuário, com o instrumento de cada uma',
  access: 'user',
  query: PaginationQuerySchema,
  responses: {
    200: { description: 'Página de avaliações', schema: AuthoredReviewPageResponseSchema },
  },
});

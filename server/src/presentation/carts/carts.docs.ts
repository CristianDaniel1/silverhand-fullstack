import { RouteDocsBuilder } from '../shared/docs/route-docs.builder.ts';
import { IdNumberParamsSchema } from '../shared/schemas/id-number.validator.ts';
import { AddToCartSchema } from './schemas/add-to-cart.validator.ts';
import { CartItemResponseSchema, CartResponseSchema } from './schemas/cart-response.schema.ts';
import { UpdateCartItemSchema } from './schemas/update-cart-item.validator.ts';

export const cartDocs = new RouteDocsBuilder('/cart', 'Carrinho')
  .add({
    method: 'get',
    path: '/',
    summary: 'Carrinho do usuário (vazio se ainda não existir)',
    access: 'user',
    responses: { 200: { description: 'Carrinho', schema: CartResponseSchema } },
  })
  .add({
    method: 'post',
    path: '/items',
    summary: 'Adiciona um instrumento (soma à quantidade se já estiver no carrinho)',
    access: 'user',
    body: AddToCartSchema,
    responses: {
      201: { description: 'Item adicionado', schema: CartItemResponseSchema },
      422: { description: 'Sem estoque ou acima do limite por item' },
    },
  })
  .add({
    method: 'patch',
    path: '/items/:id',
    summary: 'Define a quantidade de um item',
    access: 'user',
    params: IdNumberParamsSchema,
    body: UpdateCartItemSchema,
    responses: { 200: { description: 'Item atualizado', schema: CartItemResponseSchema } },
  })
  .add({
    method: 'delete',
    path: '/items/:id',
    summary: 'Remove um item do carrinho',
    access: 'user',
    params: IdNumberParamsSchema,
    responses: { 204: { description: 'Item removido' } },
  })
  .add({
    method: 'delete',
    path: '/',
    summary: 'Esvazia o carrinho',
    access: 'user',
    responses: { 204: { description: 'Carrinho esvaziado' } },
  });

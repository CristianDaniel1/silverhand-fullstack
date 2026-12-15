import { RouteDocsBuilder } from '../shared/docs/route-docs.builder.ts';
import { PaginationQuerySchema } from '../shared/schemas/pagination.validator.ts';
import { UuidParamsSchema } from '../shared/schemas/uuid.validator.ts';
import { CreateOrderSchema } from './schemas/create-order.validator.ts';
import { GetOrdersQuerySchema } from './schemas/get-orders.validator.ts';
import { OrderQuoteResponseSchema } from './schemas/order-quote-response.schema.ts';
import { OrderPageResponseSchema, OrderResponseSchema } from './schemas/order-response.schema.ts';
import { PayWithCardSchema } from './schemas/pay-with-card.validator.ts';
import { QuoteOrderQuerySchema } from './schemas/quote-order.validator.ts';
import { UpdateOrderStatusSchema } from './schemas/update-order-status.validator.ts';

export const orderDocs = new RouteDocsBuilder('/orders', 'Pedidos')
  .add({
    method: 'get',
    path: '/quote',
    summary: 'Calcula frete, desconto e total do carrinho atual',
    access: 'user',
    query: QuoteOrderQuerySchema,
    responses: { 200: { description: 'Cotação', schema: OrderQuoteResponseSchema } },
  })
  .add({
    method: 'post',
    path: '/',
    summary: 'Finaliza a compra do carrinho',
    description:
      'Reserva o estoque e cria o pedido numa transação. Pix gera um código a confirmar; cartão é cobrado na hora (recusado mantém o pedido aguardando pagamento).',
    access: 'user',
    body: CreateOrderSchema,
    responses: {
      201: { description: 'Pedido criado', schema: OrderResponseSchema },
      422: { description: 'Carrinho vazio, sem estoque ou dados de pagamento inválidos' },
    },
  })
  .add({
    method: 'get',
    path: '/mine',
    summary: 'Pedidos do usuário',
    access: 'user',
    query: PaginationQuerySchema,
    responses: { 200: { description: 'Página de pedidos', schema: OrderPageResponseSchema } },
  })
  .add({
    method: 'get',
    path: '/',
    summary: 'Todos os pedidos (admin)',
    access: 'admin',
    query: GetOrdersQuerySchema,
    responses: { 200: { description: 'Página de pedidos', schema: OrderPageResponseSchema } },
  })
  .add({
    method: 'get',
    path: '/:id',
    summary: 'Detalhes de um pedido (dono ou admin)',
    access: 'user',
    params: UuidParamsSchema,
    responses: {
      200: { description: 'Pedido', schema: OrderResponseSchema },
      404: { description: 'Não encontrado' },
    },
  })
  .add({
    method: 'post',
    path: '/:id/payment/pix/confirm',
    summary: 'Simula a confirmação de um Pix (no lugar do aviso do banco)',
    access: 'user',
    params: UuidParamsSchema,
    responses: { 200: { description: 'Pedido pago', schema: OrderResponseSchema } },
  })
  .add({
    method: 'post',
    path: '/:id/payment/card',
    summary: 'Paga (ou tenta de novo) um pedido com cartão',
    access: 'user',
    params: UuidParamsSchema,
    body: PayWithCardSchema,
    responses: { 200: { description: 'Resultado do pagamento', schema: OrderResponseSchema } },
  })
  .add({
    method: 'post',
    path: '/:id/cancel',
    summary: 'Cancela um pedido aguardando pagamento (o estoque volta)',
    access: 'user',
    params: UuidParamsSchema,
    responses: { 200: { description: 'Pedido cancelado', schema: OrderResponseSchema } },
  })
  .add({
    method: 'patch',
    path: '/:id/status',
    summary: 'Avança o status do pedido: enviar, entregar, reembolsar (admin)',
    access: 'admin',
    params: UuidParamsSchema,
    body: UpdateOrderStatusSchema,
    responses: {
      200: { description: 'Status atualizado', schema: OrderResponseSchema },
      422: { description: 'Transição não permitida' },
    },
  });

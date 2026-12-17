import { RouteDocsBuilder } from '../shared/docs/route-docs.builder.ts';
import { AdminSummaryResponseSchema } from './schemas/admin-summary-response.schema.ts';

export const adminDocs = new RouteDocsBuilder('/admin', 'Admin').add({
  method: 'get',
  path: '/summary',
  summary: 'Resumo da loja: pedidos por status, faturamento, estoque baixo',
  access: 'admin',
  responses: { 200: { description: 'Resumo', schema: AdminSummaryResponseSchema } },
});

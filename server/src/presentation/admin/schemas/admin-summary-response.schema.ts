import { z } from 'zod';
import type { AdminSummaryResponseDto } from '../../../application/admin/dtos/admin-summary-response.dto.ts';
import { ORDER_STATUSES } from '../../../domain/orders/constants/order-status.constants.ts';
import { InstrumentResponseSchema } from '../../instruments/schemas/instrument-response.schema.ts';
import { PriceSchema } from '../../shared/schemas/price.schema.ts';

export const AdminSummaryResponseSchema = z
  .object({
    ordersByStatus: z.record(z.enum(ORDER_STATUSES), z.number().int()),
    revenue: PriceSchema.meta({ description: 'Pedidos pagos, enviados e entregues' }),
    lowStock: z.array(InstrumentResponseSchema),
  })
  .meta({ id: 'AdminSummary' }) satisfies z.ZodType<AdminSummaryResponseDto>;

import * as z from 'zod/mini';
import { InstrumentSchema } from '@/shared/schemas/instrument.response.schema';
import type { AdminSummary } from '../interfaces/admin-summary.interface';

const countSchema = z.int();

export const AdminSummarySchema: z.ZodMiniType<AdminSummary> = z.object({
  ordersByStatus: z.object({
    PENDING_PAYMENT: countSchema,
    PAID: countSchema,
    SHIPPED: countSchema,
    DELIVERED: countSchema,
    CANCELED: countSchema,
    REFUNDED: countSchema,
  }),
  revenue: z.number(),
  lowStock: z.array(InstrumentSchema),
});

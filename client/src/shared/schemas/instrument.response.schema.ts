import * as z from 'zod/mini';
import type { Instrument } from '../interfaces/instrument.interface';
import { pageSchema } from './page.response.schema';

export const InstrumentSchema: z.ZodMiniType<Instrument> = z.object({
  id: z.number(),
  slug: z.string(),
  name: z.string(),
  brand: z.string(),
  description: z.nullable(z.string()),
  legend: z.nullable(z.string()),
  specs: z.nullable(z.record(z.string(), z.string())),
  price: z.number(),
  pixPrice: z.number(),
  maxInstallments: z.number(),
  stringNum: z.number(),
  stock: z.number(),
  category: z.enum(['GUITARRA', 'CONTRABAIXO', 'VIOLAO']),
  isFeatured: z.boolean(),
  image: z.nullable(z.string()),
  images: z.array(z.object({ id: z.number(), url: z.string(), alt: z.nullable(z.string()) })),
  rating: z.object({ average: z.number(), count: z.number() }),
  archived: z.boolean(),
});

export const InstrumentPageSchema = pageSchema(InstrumentSchema);

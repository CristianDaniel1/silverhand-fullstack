import { z } from 'zod';
import type { Instrument } from '../interfaces/instrument.interface';
import { pageSchema } from './page.response.schema';

export const InstrumentSchema: z.ZodType<Instrument> = z.object({
  id: z.number(),
  slug: z.string(),
  name: z.string(),
  brand: z.string(),
  description: z.string().nullable(),
  legend: z.string().nullable(),
  specs: z.record(z.string(), z.string()).nullable(),
  price: z.number(),
  pixPrice: z.number(),
  maxInstallments: z.number(),
  stringNum: z.number(),
  stock: z.number(),
  category: z.enum(['GUITARRA', 'CONTRABAIXO', 'VIOLAO']),
  isFeatured: z.boolean(),
  image: z.string().nullable(),
  images: z.array(z.object({ id: z.number(), url: z.string(), alt: z.string().nullable() })),
  archived: z.boolean(),
});

export const InstrumentPageSchema = pageSchema(InstrumentSchema);

import { z } from 'zod';
import type { InstrumentResponseDto } from '../../../application/instruments/dtos/instrument-response.dto.ts';
import { INSTRUMENT_CATEGORIES } from '../../../domain/instruments/constants/instrument.constants.ts';
import { pageResponseSchema } from '../../shared/schemas/page-response.schema.ts';
import { PriceSchema } from '../../shared/schemas/price.schema.ts';

export const InstrumentResponseSchema = z
  .object({
    id: z.number().int(),
    slug: z.string(),
    name: z.string(),
    brand: z.string(),
    description: z.string().nullable(),
    legend: z.string().nullable().meta({ description: 'História do instrumento na voz do Johnny' }),
    specs: z.record(z.string(), z.string()).nullable(),
    price: PriceSchema,
    pixPrice: PriceSchema.meta({ description: 'Preço à vista no Pix' }),
    maxInstallments: z.number().int().meta({ description: 'Parcelas sem juros no cartão' }),
    stringNum: z.number().int(),
    stock: z.number().int(),
    category: z.enum(INSTRUMENT_CATEGORIES),
    isFeatured: z.boolean(),
    image: z.string().nullable().meta({ description: 'Imagem de capa (primeira da galeria)' }),
    images: z.array(
      z.object({ id: z.number().int(), url: z.string(), alt: z.string().nullable() }),
    ),
    rating: z
      .object({ average: z.number(), count: z.number().int() })
      .meta({ description: 'Média das avaliações (0 sem avaliações) e quantas são' }),
    archived: z.boolean(),
    createdAt: z.iso.datetime(),
  })
  .meta({ id: 'Instrument' }) satisfies z.ZodType<InstrumentResponseDto>;

export const InstrumentPageResponseSchema = pageResponseSchema(
  InstrumentResponseSchema,
  'InstrumentPage',
);

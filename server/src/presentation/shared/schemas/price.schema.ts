import { z } from 'zod';

export const PriceSchema = z.number().meta({ description: 'Valor em reais', example: 5661.9 });

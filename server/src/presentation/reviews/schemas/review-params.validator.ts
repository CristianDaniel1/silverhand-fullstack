import { z } from 'zod';
import { idParamSchema } from '../../shared/schemas/id.schema.ts';

export const ReviewParamsSchema = z.object({ instrumentId: idParamSchema('Instrument id') });

import { z } from 'zod';
import { idParamSchema } from './id.schema.ts';

export const IdNumberParamsSchema = z.object({ id: idParamSchema('Id') });

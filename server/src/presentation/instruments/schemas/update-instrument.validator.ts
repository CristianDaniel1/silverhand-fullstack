import { CreateInstrumentSchema } from './create-instrument.validator.ts';

/** Images have their own endpoint (POST /instruments/:id/images). */
export const UpdateInstrumentSchema = CreateInstrumentSchema.omit({ images: true })
  .partial()
  .meta({ id: 'UpdateInstrumentInput' });

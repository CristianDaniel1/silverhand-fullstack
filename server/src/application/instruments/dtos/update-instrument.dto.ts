import type { CreateInstrumentDto } from './create-instrument.dto.ts';

export type UpdateInstrumentDto = Partial<Omit<CreateInstrumentDto, 'images'>>;

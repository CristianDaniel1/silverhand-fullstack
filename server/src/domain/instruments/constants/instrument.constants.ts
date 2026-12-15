export const INSTRUMENT_CATEGORIES = ['GUITARRA', 'CONTRABAIXO', 'VIOLAO'] as const;

export type InstrumentCategory = (typeof INSTRUMENT_CATEGORIES)[number];

export const INSTRUMENT_SORTS = ['newest', 'price_asc', 'price_desc', 'name'] as const;

export type InstrumentSort = (typeof INSTRUMENT_SORTS)[number];

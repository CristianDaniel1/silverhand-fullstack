export const INSTRUMENT_CATEGORIES = ['GUITARRA', 'CONTRABAIXO', 'VIOLAO'] as const;

export type InstrumentCategory = (typeof INSTRUMENT_CATEGORIES)[number];

export const INSTRUMENT_SORTS = ['newest', 'price_asc', 'price_desc', 'name'] as const;

export type InstrumentSort = (typeof INSTRUMENT_SORTS)[number];

/** Whether a listing hides archived instruments (the store), mixes them in or shows only them (admin). */
export const ARCHIVED_FILTERS = ['exclude', 'include', 'only'] as const;

export type ArchivedFilter = (typeof ARCHIVED_FILTERS)[number];

/** Stock at or below this is "low": the store shows "últimas unidades" and the admin is warned. */
export const LOW_STOCK_THRESHOLD = 3;

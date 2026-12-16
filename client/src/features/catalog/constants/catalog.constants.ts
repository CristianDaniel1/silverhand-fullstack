/** Instruments per "load more" page. */
export const CATALOG_PAGE_SIZE = 12;

/** Johnny's picks shown on the home page (the seed features one per category). */
export const FEATURED_INSTRUMENTS_COUNT = 3;

/** Related instruments shown on a product page. */
export const RELATED_INSTRUMENTS_COUNT = 4;

/** How long a catalog page stays fresh. */
export const CATALOG_STALE_TIME_MS = 5 * 60 * 1000;

/** How long an instrument page stays fresh. */
export const INSTRUMENT_STALE_TIME_MS = 60 * 1000;

/** Brands and price range change rarely. */
export const FACETS_STALE_TIME_MS = 60 * 60 * 1000;

/** From this stock down, the card warns that few units are left. */
export const LOW_STOCK_THRESHOLD = 3;

/** Sort used when the URL has none. */
export const DEFAULT_CATALOG_SORT = 'newest';

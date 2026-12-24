import { instrumentRoute, ROUTES } from '@/shared/constants/routes.constants';

/** Wait before downloading the likely pages, so they do not compete with the first load. */
export const LIKELY_PAGES_DELAY_MS = 2000;

/** Pages most visits go to next: the catalog and a product (any slug has the same code). */
export const LIKELY_PATHS = [ROUTES.catalog, instrumentRoute('qualquer')];

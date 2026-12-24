import { SITE_NAME } from '../constants/site.constants';

/** Browser title of a page, store name first: "SilverHand · Guitarras". */
export const pageTitle = (title: string, section?: string) =>
  `${section ? `${SITE_NAME} ${section}` : SITE_NAME} · ${title}`;

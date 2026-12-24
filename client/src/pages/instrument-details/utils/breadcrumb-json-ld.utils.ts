import { absoluteUrl } from '@/shared/utils/absolute-url.utils';
import type { Breadcrumb } from '../interfaces/breadcrumb.interface';
import { serializeJsonLd } from './serialize-json-ld.utils';

/** schema.org BreadcrumbList with the same trail the page shows. */
export const breadcrumbJsonLd = (breadcrumbs: Breadcrumb[]): string =>
  serializeJsonLd({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map(({ name, path }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: absoluteUrl(path),
    })),
  });

import { instrumentRoute } from '@/shared/constants/routes.constants';
import type { Instrument } from '@/shared/interfaces/instrument.interface';
import { absoluteUrl } from '@/shared/utils/absolute-url.utils';
import { serializeJsonLd } from './serialize-json-ld.utils';

/**
 * schema.org Product of an instrument, for search engines (price, stock, brand and,
 * when there are reviews, the average rating).
 */
export const productJsonLd = (instrument: Instrument): string => {
  const { average, count } = instrument.rating;
  const product = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: instrument.name,
    brand: { '@type': 'Brand', name: instrument.brand },
    image: instrument.images.length
      ? instrument.images.map((image) => image.url)
      : [instrument.image].filter(Boolean),
    description: instrument.description ?? undefined,
    sku: String(instrument.id),
    offers: {
      '@type': 'Offer',
      url: absoluteUrl(instrumentRoute(instrument.slug)),
      priceCurrency: 'BRL',
      price: instrument.price.toFixed(2),
      availability:
        instrument.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
    aggregateRating: count
      ? { '@type': 'AggregateRating', ratingValue: average, reviewCount: count, bestRating: 5 }
      : undefined,
  };

  return serializeJsonLd(product);
};

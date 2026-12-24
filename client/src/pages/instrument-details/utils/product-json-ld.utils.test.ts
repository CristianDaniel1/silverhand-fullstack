import { describe, expect, test } from 'vitest';
import { buildInstrument } from '@/shared/testing/fixtures';
import { productJsonLd } from './product-json-ld.utils';

describe('productJsonLd', () => {
  test('describes the offer with the real price and availability', () => {
    const jsonLd = JSON.parse(productJsonLd(buildInstrument({ stock: 0 })));

    expect(jsonLd).toMatchObject({
      '@type': 'Product',
      brand: { name: 'Fender' },
      offers: {
        price: '5661.90',
        priceCurrency: 'BRL',
        availability: 'https://schema.org/OutOfStock',
      },
    });
  });

  test('adds the average rating only when there are reviews', () => {
    const unrated = JSON.parse(productJsonLd(buildInstrument()));
    const rated = JSON.parse(
      productJsonLd(buildInstrument({ rating: { average: 4.5, count: 12 } })),
    );

    expect(unrated.aggregateRating).toBeUndefined();
    expect(rated.aggregateRating).toMatchObject({ ratingValue: 4.5, reviewCount: 12 });
  });

  test('cannot close the script tag it lives in', () => {
    const jsonLd = productJsonLd(buildInstrument({ name: '</script><script>alert(1)</script>' }));

    expect(jsonLd).not.toContain('</script>');
  });
});

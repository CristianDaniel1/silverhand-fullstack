import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { instrumentsData } from '../../server/src/data/seed/data.ts';
import {
  buildSeedPurchases,
  buildSeedReviews,
  REVIEWER_EMAILS,
} from '../../server/src/data/seed/reviews.data.ts';
import { createSlug } from './create-slug.ts';

const DATA_DIR = resolve(import.meta.dirname, '..', 'src', 'demo', 'data');

/** Same picks as the server's seed: the most expensive instrument of each category. */
const featuredNames = new Set(
  ['GUITARRA', 'CONTRABAIXO', 'VIOLAO'].map(
    (category) =>
      instrumentsData
        .filter((instrument) => instrument.category === category)
        .sort((first, second) => second.price - first.price)[0]?.name,
  ),
);

const instruments = instrumentsData.map((instrument) => ({
  ...instrument,
  slug: createSlug(instrument.name),
  isFeatured: featuredNames.has(instrument.name),
}));

const reviews = buildSeedReviews(instruments.length, REVIEWER_EMAILS.length);
const purchases = buildSeedPurchases(reviews);

writeFileSync(
  resolve(DATA_DIR, 'instruments.seed.json'),
  `${JSON.stringify(instruments, null, 2)}\n`,
);
writeFileSync(
  resolve(DATA_DIR, 'reviews.seed.json'),
  `${JSON.stringify({ reviews, purchases }, null, 2)}\n`,
);
console.log(
  `✓ Demo: ${instruments.length} instrumentos e ${reviews.length} avaliações em src/demo/data`,
);

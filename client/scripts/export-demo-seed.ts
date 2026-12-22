// Writes src/demo/data/instruments.seed.json from the server's seed, so the demo shows the
// same catalog as a local install. Run with: pnpm --filter @silverhand/web demo:seed
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { instrumentsData } from '../../server/src/data/seed/data.ts';

const OUTPUT = resolve(import.meta.dirname, '..', 'src', 'demo', 'data', 'instruments.seed.json');

/** Same rule as InstrumentEntity.createSlug on the server; keep both in step. */
const createSlug = (name: string) =>
  name
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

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

writeFileSync(OUTPUT, `${JSON.stringify(instruments, null, 2)}\n`);
console.log(`✓ Demo: ${instruments.length} instrumentos em src/demo/data/instruments.seed.json`);

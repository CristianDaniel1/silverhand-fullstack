import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { gzipSync } from 'node:zlib';

interface Budget {
  label: string;
  /** Files of the first load, from index.html. */
  pattern: RegExp;
  /** Largest gzipped size allowed, in kB. */
  maxKb: number;
}

const DIST = resolve(import.meta.dirname, '..', 'dist');

const BUDGETS: Budget[] = [
  {
    label: 'JavaScript inicial',
    pattern: /<(?:script[^>]+src|link[^>]+rel="modulepreload"[^>]+href)="\/([^"]+\.js)"/g,
    maxKb: 210,
  },
  {
    label: 'CSS inicial',
    pattern: /<link[^>]+rel="stylesheet"[^>]+href="\/([^"]+\.css)"/g,
    maxKb: 15,
  },
];

const html = readFileSync(resolve(DIST, 'index.html'), 'utf8');
let hasFailed = false;

for (const budget of BUDGETS) {
  const files = [...html.matchAll(budget.pattern)].map((match) => match[1] ?? '');
  if (!files.length) throw new Error(`${budget.label}: nenhum arquivo em dist/index.html`);

  const gzippedBytes = files.reduce(
    (total, file) => total + gzipSync(readFileSync(resolve(DIST, file))).length,
    0,
  );
  const sizeKb = gzippedBytes / 1024;
  const isOver = sizeKb > budget.maxKb;
  hasFailed ||= isOver;

  const mark = isOver ? '✗' : '✓';
  console.log(
    `${mark} ${budget.label}: ${sizeKb.toFixed(1)} kB gzip (limite ${budget.maxKb} kB, ${files.length} arquivos)`,
  );
}

if (hasFailed) {
  console.error('Orçamento de bundle estourado. Divida o código (lazy) ou revise as dependências.');
  process.exit(1);
}

// Writes dist/robots.txt and, when VITE_SITE_URL is set, dist/sitemap.xml with the public
// pages and every instrument of the seed. Runs after `vite build` (see the build script).
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { loadEnv } from 'vite';
import { instrumentsData } from '../../server/src/data/seed/data.ts';

const CLIENT_DIR = resolve(import.meta.dirname, '..');
const DIST = resolve(CLIENT_DIR, 'dist');

/** Private or transactional pages that search engines should skip. */
const DISALLOWED_PATHS = ['/admin', '/checkout', '/perfil', '/pedidos', '/dev'];

const PUBLIC_PATHS = [
  '/',
  '/instrumentos',
  '/instrumentos?categoria=guitarra',
  '/instrumentos?categoria=contrabaixo',
  '/instrumentos?categoria=violao',
  '/qual-e-o-seu-som',
];

/** Same rule as InstrumentEntity.createSlug on the server; keep both in step. */
const createSlug = (name: string) =>
  name
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const escapeXml = (text: string) => text.replaceAll('&', '&amp;');

const env = loadEnv('production', CLIENT_DIR, 'VITE_');
const siteUrl = (process.env.VITE_SITE_URL ?? env.VITE_SITE_URL)?.replace(/\/$/, '');

const robotsLines = [
  'User-agent: *',
  ...DISALLOWED_PATHS.map((path) => `Disallow: ${path}`),
  ...(siteUrl ? ['', `Sitemap: ${siteUrl}/sitemap.xml`] : []),
];
writeFileSync(resolve(DIST, 'robots.txt'), `${robotsLines.join('\n')}\n`);

if (siteUrl) {
  const instrumentPaths = instrumentsData.map(({ name }) => `/instrumentos/${createSlug(name)}`);
  const urls = [...PUBLIC_PATHS, ...instrumentPaths]
    .map((path) => `  <url><loc>${escapeXml(`${siteUrl}${path}`)}</loc></url>`)
    .join('\n');
  writeFileSync(
    resolve(DIST, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  console.log(
    `✓ SEO: robots.txt e sitemap.xml com ${PUBLIC_PATHS.length + instrumentPaths.length} URLs`,
  );
} else {
  console.log('✓ SEO: robots.txt gerado; sitemap.xml pulado (defina VITE_SITE_URL para gerá-lo)');
}

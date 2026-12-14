// Reads and writes the local .env files (root: Docker infrastructure; server: API), so the
// scripts use the configured credentials instead of hardcoded ones.
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseEnv } from 'node:util';

export const root = resolve(import.meta.dirname, '..');
export const serverDir = resolve(root, 'server');

/** Name of the Postgres container defined in docker-compose.yml. */
export const POSTGRES_CONTAINER = 'silverhand-postgres';

/** Variables of a .env-style file, or an empty object when it does not exist. */
export const readEnvFile = (path: string): Record<string, string> => {
  if (!existsSync(path)) return {};
  return parseEnv(readFileSync(path, 'utf8')) as Record<string, string>;
};

/** Root infrastructure variables: the root .env, falling back to .env.example. */
export const readInfraEnv = (): Record<string, string> => {
  const env = readEnvFile(resolve(root, '.env'));
  return Object.keys(env).length ? env : readEnvFile(resolve(root, '.env.example'));
};

/** Postgres connection URL of the Docker database, built from the root .env. */
export const databaseUrlFromInfra = (database?: string): string => {
  const env = readInfraEnv();
  const url = new URL('postgresql://localhost');
  url.username = env.POSTGRES_USER ?? 'silverhand';
  url.password = env.POSTGRES_PASSWORD ?? '';
  url.port = env.POSTGRES_PORT ?? '5433';
  url.pathname = `/${database ?? env.POSTGRES_DB ?? 'silverhand'}`;
  url.searchParams.set('schema', 'public');
  return url.toString();
};

/**
 * Replaces the value of existing keys in a .env-style text, keeping comments and order.
 *
 * @param template - Original file content.
 * @param values - Keys to overwrite.
 * @returns The updated content.
 */
export const setEnvValues = (template: string, values: Record<string, string>): string =>
  Object.entries(values).reduce(
    (content, [key, value]) => content.replace(new RegExp(`^${key}=.*$`, 'm'), `${key}=${value}`),
    template,
  );

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseEnv } from 'node:util';

export const root = resolve(import.meta.dirname, '..');
export const serverDir = resolve(root, 'server');

/** Name of the Postgres container defined in docker-compose.yml. */
const POSTGRES_CONTAINER = 'silverhand-postgres';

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
 * Runs SQL inside the Postgres container (no host psql or credentials needed).
 *
 * @param sql - Statement to run.
 * @returns The unformatted output of psql.
 */
export const runSql = (sql: string): string => {
  const { POSTGRES_USER = 'silverhand', POSTGRES_DB = 'silverhand' } = readInfraEnv();
  const psqlArgs = ['psql', '-U', POSTGRES_USER, '-d', POSTGRES_DB, '-tAc', sql];
  const output = execFileSync('docker', ['exec', POSTGRES_CONTAINER, ...psqlArgs], {
    encoding: 'utf8',
  });
  return output.trim();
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
    (content, [key, value]) =>
      content.replace(new RegExp(`^${key}=.*$`, 'm'), () => `${key}=${value}`),
    template,
  );

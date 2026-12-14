// Ensures the test database (server/.env.test) exists in the Docker Postgres with the migrations
// applied. Idempotent: safe to run before every test session.
import { execFileSync, execSync } from 'node:child_process';
import { resolve } from 'node:path';
import { POSTGRES_CONTAINER, readEnvFile, readInfraEnv, serverDir } from './local-env.ts';

const testEnv = readEnvFile(resolve(serverDir, '.env.test'));
if (!testEnv.POSTGRES_URL) throw new Error('server/.env.test not found (run pnpm setup)');

const testDatabase = new URL(testEnv.POSTGRES_URL).pathname.slice(1);
if (!/^\w+$/.test(testDatabase)) throw new Error(`Invalid test database name: ${testDatabase}`);

const infraEnv = readInfraEnv();

/** Runs SQL inside the Postgres container (no host psql or credentials needed). */
const psql = (sql: string): string =>
  execFileSync(
    'docker',
    [
      'exec',
      POSTGRES_CONTAINER,
      'psql',
      '-U',
      infraEnv.POSTGRES_USER,
      '-d',
      infraEnv.POSTGRES_DB,
      '-tAc',
      sql,
    ],
    { encoding: 'utf8' },
  ).trim();

if (psql(`SELECT 1 FROM pg_database WHERE datname = '${testDatabase}'`) !== '1') {
  psql(`CREATE DATABASE "${testDatabase}"`);
  console.log(`✓ Test database ${testDatabase} created`);
}

execSync('pnpm exec dotenv -e .env.test -- prisma migrate deploy', {
  cwd: serverDir,
  stdio: 'inherit',
});
console.log(`✓ Test database ${testDatabase} is up to date`);

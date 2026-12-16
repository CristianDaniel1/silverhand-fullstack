// Recreates the end-to-end database (silverhand_e2e) from scratch (migrations and the demo
// seed), then starts the API on it. Every Playwright run starts from the same catalog and
// stock. Used as the API web server of client/playwright.config.ts, which sets the port and
// the allowed origins.
import { execFileSync, execSync, spawn } from 'node:child_process';
import { POSTGRES_CONTAINER, databaseUrlFromInfra, readInfraEnv, serverDir } from './local-env.ts';

const E2E_DATABASE = 'silverhand_e2e';

const infraEnv = readInfraEnv();

/** Runs SQL inside the Postgres container (no host psql or credentials needed). */
const psql = (sql: string): void => {
  execFileSync('docker', [
    'exec',
    POSTGRES_CONTAINER,
    'psql',
    '-U',
    infraEnv.POSTGRES_USER ?? 'silverhand',
    '-d',
    infraEnv.POSTGRES_DB ?? 'silverhand',
    '-c',
    sql,
  ]);
};

psql(`DROP DATABASE IF EXISTS "${E2E_DATABASE}" WITH (FORCE)`);
psql(`CREATE DATABASE "${E2E_DATABASE}"`);

const env = { ...process.env, POSTGRES_URL: databaseUrlFromInfra(E2E_DATABASE) };
execSync('pnpm exec prisma migrate deploy', { cwd: serverDir, stdio: 'inherit', env });
execSync('pnpm exec prisma db seed', { cwd: serverDir, stdio: 'inherit', env });
console.log(`✓ End-to-end database ${E2E_DATABASE} ready`);

// A shell is needed on Windows, where pnpm is a .cmd script; the command has no user input.
const api = spawn('pnpm --filter @silverhand/api dev', { stdio: 'inherit', env, shell: true });
api.on('exit', (code) => process.exit(code ?? 0));

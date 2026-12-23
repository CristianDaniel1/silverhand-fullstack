// One-time (and idempotent) local setup: .env files, Docker infrastructure, migrations and seed.
// Usage: pnpm setup   (requires Docker running)
import { execSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { appendFileSync, copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  databaseUrlFromInfra,
  readEnvFile,
  readInfraEnv,
  root,
  serverDir,
  setEnvValues,
} from './local-env.ts';

const run = (command: string, cwd = root) => execSync(command, { cwd, stdio: 'inherit' });

/** Docker credentials taken from the connection URL the API already uses, if any. */
const infraValuesFromServerEnv = (): Record<string, string> => {
  const serverUrl = readEnvFile(resolve(serverDir, '.env')).POSTGRES_URL;
  if (!serverUrl?.startsWith('postgres')) return {};

  const url = new URL(serverUrl);
  const values: Record<string, string> = {
    POSTGRES_USER: decodeURIComponent(url.username),
    POSTGRES_PASSWORD: decodeURIComponent(url.password),
    POSTGRES_DB: url.pathname.slice(1),
    POSTGRES_PORT: url.port,
  };

  return Object.fromEntries(Object.entries(values).filter(([, value]) => value));
};

// 1. Root .env: Docker credentials and ports. An existing server/.env keeps its credentials,
//    so it keeps working with the new container.
const infraEnvPath = resolve(root, '.env');
if (existsSync(infraEnvPath)) {
  console.log('✓ .env already exists');
} else {
  const inherited = infraValuesFromServerEnv();
  const template = readFileSync(resolve(root, '.env.example'), 'utf8');
  writeFileSync(infraEnvPath, setEnvValues(template, inherited));
  console.log('✓ .env created from .env.example');
}

// Secret of the API container (pnpm docker:up). Added to older .env files too.
if (!/^API_JWT_SEED=./m.test(readFileSync(infraEnvPath, 'utf8'))) {
  appendFileSync(infraEnvPath, `\nAPI_JWT_SEED=${randomBytes(32).toString('hex')}\n`);
  console.log('✓ API_JWT_SEED added to .env (API container of pnpm docker:up)');
}

const infraEnv = readInfraEnv();

// 2. server/.env: API configuration pointing at the Docker database, with a random JWT secret.
const serverEnvPath = resolve(serverDir, '.env');
if (existsSync(serverEnvPath)) {
  console.log('✓ server/.env already exists');
} else {
  const template = readFileSync(resolve(serverDir, '.env.example'), 'utf8');
  writeFileSync(
    serverEnvPath,
    setEnvValues(template, {
      POSTGRES_URL: databaseUrlFromInfra(),
      JWT_SEED: randomBytes(32).toString('hex'),
    }),
  );
  console.log('✓ server/.env created (database from the root .env)');
}

// 3. server/.env.test: same Postgres, separate database.
const testEnvPath = resolve(serverDir, '.env.test');
if (existsSync(testEnvPath)) {
  console.log('✓ server/.env.test already exists');
} else {
  const testDatabase = `${infraEnv.POSTGRES_DB}_test`;
  const template = readFileSync(resolve(serverDir, '.env.test.example'), 'utf8');
  writeFileSync(
    testEnvPath,
    setEnvValues(template, {
      POSTGRES_URL: databaseUrlFromInfra(testDatabase),
    }),
  );
  console.log('✓ server/.env.test created');
}

if (!existsSync(resolve(root, 'client/.env')) && existsSync(resolve(root, 'client/.env.example'))) {
  copyFileSync(resolve(root, 'client/.env.example'), resolve(root, 'client/.env'));
  console.log('✓ client/.env created');
}

// 4. Docker: --wait returns once the healthchecks pass.
run('docker compose up -d --wait postgres mailpit');
console.log(`✓ Postgres (localhost:${infraEnv.POSTGRES_PORT}) and Mailpit are up`);

// 5. Database schema, Prisma Client and the test database.
run('pnpm exec prisma generate', serverDir);
run('pnpm exec prisma migrate deploy', serverDir);
run('node scripts/prepare-test-db.ts');

// 6. Demo users and instruments (idempotent: existing data is kept).
run('pnpm exec prisma db seed', serverDir);
console.log('✓ Demo data ensured');

console.log('\nAll set. Run `pnpm dev` and open http://localhost:5173');

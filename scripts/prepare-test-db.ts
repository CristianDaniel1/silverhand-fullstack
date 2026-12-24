import { execSync } from 'node:child_process';
import { resolve } from 'node:path';
import { readEnvFile, runSql, serverDir } from './local-env.ts';

const testEnv = readEnvFile(resolve(serverDir, '.env.test'));
if (!testEnv.POSTGRES_URL) throw new Error('server/.env.test not found (run pnpm setup)');

const testDatabase = new URL(testEnv.POSTGRES_URL).pathname.slice(1);
if (!/^\w+$/.test(testDatabase)) throw new Error(`Invalid test database name: ${testDatabase}`);

if (runSql(`SELECT 1 FROM pg_database WHERE datname = '${testDatabase}'`) !== '1') {
  runSql(`CREATE DATABASE "${testDatabase}"`);
  console.log(`✓ Test database ${testDatabase} created`);
}

execSync('pnpm exec dotenv -e .env.test -- prisma migrate deploy', {
  cwd: serverDir,
  stdio: 'inherit',
});
console.log(`✓ Test database ${testDatabase} is up to date`);

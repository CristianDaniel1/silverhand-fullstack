import { execSync, spawn } from 'node:child_process';
import { databaseUrlFromInfra, runSql, serverDir } from './local-env.ts';

const E2E_DATABASE = 'silverhand_e2e';

runSql(`DROP DATABASE IF EXISTS "${E2E_DATABASE}" WITH (FORCE)`);
runSql(`CREATE DATABASE "${E2E_DATABASE}"`);

const env = { ...process.env, POSTGRES_URL: databaseUrlFromInfra(E2E_DATABASE) };
execSync('pnpm exec prisma migrate deploy', { cwd: serverDir, stdio: 'inherit', env });
execSync('pnpm exec prisma db seed', { cwd: serverDir, stdio: 'inherit', env });
console.log(`✓ End-to-end database ${E2E_DATABASE} ready`);

// A shell is needed on Windows, where pnpm is a .cmd script; the command has no user input.
const api = spawn('pnpm --filter @silverhand/api dev', { stdio: 'inherit', env, shell: true });
api.on('exit', (code) => process.exit(code ?? 0));

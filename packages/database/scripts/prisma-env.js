const { execSync } = require('child_process');
const { existsSync } = require('fs');
const { resolve } = require('path');
const dotenv = require('dotenv');

const rootEnv = resolve(__dirname, '../../../.env');
const localEnv = resolve(__dirname, '../.env');

if (existsSync(rootEnv)) {
  dotenv.config({ path: rootEnv });
} else if (existsSync(localEnv)) {
  dotenv.config({ path: localEnv });
}

const args = process.argv.slice(2).join(' ');
execSync(`npx prisma ${args}`, {
  cwd: resolve(__dirname, '..'),
  stdio: 'inherit',
  env: process.env,
});

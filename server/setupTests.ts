require('dotenv').config({ path: '.env.test' });

// External services are never reached by the test suite; these placeholders only
// satisfy env validation when .env.test does not define them.
const TEST_ENV_DEFAULTS: Record<string, string> = {
  ACCEPTED_ORIGINS: 'http://localhost:5173',
  MAILER_SERVICE: 'test',
  MAILER_EMAIL: 'tests@silverhand.test',
  MAILER_SECRET_KEY: 'test',
  CLOUDINARY_API_KEY: 'test',
  CLOUDINARY_API_SECRET: 'test',
  CLOUDINARY_CLOUD_NAME: 'test',
};

for (const [key, value] of Object.entries(TEST_ENV_DEFAULTS)) {
  process.env[key] ??= value;
}

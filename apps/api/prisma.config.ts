import { defineConfig, env } from 'prisma/config';

// Local dev reads the root .env; CI and AWS set DATABASE_URL directly.
try {
  process.loadEnvFile('../../.env');
} catch {
  // no .env file
}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  datasource: { url: env('DATABASE_URL') },
});

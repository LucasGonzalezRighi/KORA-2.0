import { loadEnvConfig } from '@next/env';
import { defineConfig } from 'drizzle-kit';

// Las mismas variables que ve Next (`.env.local`, etc.).
loadEnvConfig(process.cwd());

export default defineConfig({
  schema: './src/server/db/schema.ts',
  out: './src/server/db/migrations',
  dialect: 'postgresql',
  dbCredentials: { url: process.env.DATABASE_URL ?? '' },
});

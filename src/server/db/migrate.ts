import path from 'node:path';

import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { migrate } from 'drizzle-orm/neon-http/migrator';

import { loadDatabaseUrl } from '../cli/env';

/**
 * `npm run db:migrate` — aplica las migraciones pendientes de `./migrations`.
 *
 * En Vercel corre solo antes de cada build (`vercel-build`), así producción y
 * cada preview quedan con el esquema al día. Aplicar dos veces no hace nada:
 * Drizzle anota en la base qué migraciones ya corrieron.
 */
async function main() {
  const db = drizzle(neon(loadDatabaseUrl()));

  await migrate(db, { migrationsFolder: path.resolve(process.cwd(), 'src/server/db/migrations') });

  console.log('Migraciones al día.');
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});

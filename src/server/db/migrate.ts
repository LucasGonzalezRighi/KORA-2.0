import path from 'node:path';

import { Pool } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import { migrate } from 'drizzle-orm/neon-serverless/migrator';

import { loadDatabaseUrl } from '../cli/env';

/**
 * `npm run db:migrate` — aplica las migraciones pendientes de `./migrations`.
 *
 * En Vercel corre solo antes de cada build (`vercel-build`), así producción y
 * cada preview quedan con el esquema al día. Aplicar dos veces no hace nada:
 * Drizzle anota en la base qué migraciones ya corrieron.
 *
 * Por WebSocket (`neon-serverless`) y no por HTTP como el resto del sitio: así
 * todas las migraciones pendientes van en una sola transacción. El migrador
 * de `neon-http` manda cada sentencia por separado, y una que fallara a mitad
 * dejaría el esquema a medias y sin anotar: desde ahí fallarían todos los
 * deploys hasta arreglarlo a mano.
 */
async function main() {
  if (typeof WebSocket === 'undefined') {
    throw new Error('db:migrate necesita Node 22 o más (usa el WebSocket que trae Node).');
  }

  const pool = new Pool({ connectionString: loadDatabaseUrl() });
  try {
    await migrate(drizzle(pool), {
      migrationsFolder: path.resolve(process.cwd(), 'src/server/db/migrations'),
    });
  } finally {
    await pool.end();
  }

  console.log('Migraciones al día.');
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});

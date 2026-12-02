import type { PgDatabase, PgQueryResultHKT } from 'drizzle-orm/pg-core';

import type * as schema from './schema';

/**
 * Cualquier base Postgres con nuestro schema: Neon en el sitio, PGlite en las
 * pruebas. El repositorio recibe esto y no sabe cuál es.
 */
export type Db = PgDatabase<PgQueryResultHKT, typeof schema>;

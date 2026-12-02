import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';

import * as schema from './schema';
import type { Db } from './types';

let cached: { url: string; db: Db } | undefined;

/**
 * La base de Neon, o `null` si falta `DATABASE_URL` (en local, sin
 * credenciales: el blog usa el seed y el panel avisa).
 *
 * Usa el driver HTTP de Neon: cada consulta es un `fetch`, sin conexiones que
 * mantener abiertas entre invocaciones. A cambio no hay `db.transaction()`;
 * lo que tenga que ser atómico se escribe como una sola sentencia.
 */
export function getDb(): Db | null {
  const url = process.env.DATABASE_URL;
  if (!url) return null;

  if (cached?.url !== url) cached = { url, db: drizzle(neon(url), { schema }) };
  return cached.db;
}

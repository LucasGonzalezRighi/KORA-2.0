import path from 'node:path';

import { PGlite } from '@electric-sql/pglite';
import { sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/pglite';
import { migrate } from 'drizzle-orm/pglite/migrator';

import * as schema from './schema';
import type { Db } from './types';

/**
 * Solo para pruebas: un Postgres en memoria (PGlite) con las migraciones
 * reales aplicadas. Cada llamada es una base nueva y vacía.
 */
export async function createTestDb(): Promise<Db> {
  const db = drizzle(new PGlite(), { schema });
  await migrate(db, { migrationsFolder: path.resolve(process.cwd(), 'src/server/db/migrations') });
  return db;
}

/** Vacía todas las tablas: más rápido que levantar otra base en cada prueba. */
export async function resetTestDb(db: Db): Promise<void> {
  await db.execute(sql`truncate table posts, users, login_attempts cascade`);
}

/** Un usuario cualquiera, para `updated_by`. */
export async function createTestUser(db: Db, email = 'equipo@kora.test'): Promise<string> {
  const [user] = await db
    .insert(schema.users)
    .values({ email, name: 'Equipo Kora', passwordHash: 'x' })
    .returning({ id: schema.users.id });

  if (!user) throw new Error('No se pudo crear el usuario de prueba.');
  return user.id;
}

import { and, count, desc, eq, gt, lt, sql } from 'drizzle-orm';

import { isUuid } from '../db/ids';
import { loginAttempts, users } from '../db/schema';
import type { Db } from '../db/types';

/** Cuentas del panel e intentos de login. */

export type UserRow = typeof users.$inferSelect;

/** Fallos seguidos que bloquean un email, y por cuánto tiempo cuentan. */
export const LOCK_THRESHOLD = 5;
export const LOCK_WINDOW_MS = 15 * 60_000;
const ATTEMPTS_RETENTION_MS = 24 * 60 * 60_000;

export const normalizeEmail = (email: string) => email.trim().toLowerCase();

export async function findUserByEmail(db: Db, email: string): Promise<UserRow | null> {
  const [row] = await db
    .select()
    .from(users)
    .where(eq(users.email, normalizeEmail(email)));
  return row ?? null;
}

export async function findUserById(db: Db, id: string): Promise<UserRow | null> {
  if (!isUuid(id)) return null;
  const [row] = await db.select().from(users).where(eq(users.id, id));
  return row ?? null;
}

/**
 * Crea la cuenta, o le resetea la contraseña si ya existe. En los dos casos
 * queda marcada para cambiar la contraseña al entrar. Resetear cierra todas
 * las sesiones abiertas de la cuenta.
 */
export async function upsertUserWithTemporaryPassword(
  db: Db,
  email: string,
  name: string,
  passwordHash: string,
): Promise<UserRow> {
  const [row] = await db
    .insert(users)
    .values({ email: normalizeEmail(email), name, passwordHash, mustChangePassword: true })
    .onConflictDoUpdate({
      target: users.email,
      set: {
        name,
        passwordHash,
        mustChangePassword: true,
        sessionVersion: sql`${users.sessionVersion} + 1`,
      },
    })
    .returning();

  if (!row) throw new Error('No se pudo guardar el usuario.');
  return row;
}

/**
 * Cambia la contraseña y cierra todas las sesiones abiertas con la anterior.
 * Devuelve la versión de sesión nueva, para renovar la de quien la cambió.
 */
export async function updatePassword(db: Db, id: string, passwordHash: string): Promise<number> {
  const [row] = await db
    .update(users)
    .set({
      passwordHash,
      mustChangePassword: false,
      sessionVersion: sql`${users.sessionVersion} + 1`,
    })
    .where(eq(users.id, id))
    .returning({ sessionVersion: users.sessionVersion });

  if (!row) throw new Error('No se encontró la cuenta.');
  return row.sessionVersion;
}

/**
 * Fallos de este email en los últimos 15 minutos, contando desde su último
 * login exitoso. Con `LOCK_THRESHOLD` o más, el email está bloqueado.
 */
export async function countRecentFailures(db: Db, email: string, now: Date): Promise<number> {
  const windowStart = new Date(now.getTime() - LOCK_WINDOW_MS);

  const [lastSuccess] = await db
    .select({ at: loginAttempts.createdAt })
    .from(loginAttempts)
    .where(
      and(
        eq(loginAttempts.email, email),
        eq(loginAttempts.succeeded, true),
        gt(loginAttempts.createdAt, windowStart),
      ),
    )
    .orderBy(desc(loginAttempts.createdAt))
    .limit(1);

  const since = lastSuccess?.at ?? windowStart;

  const [failures] = await db
    .select({ total: count() })
    .from(loginAttempts)
    .where(
      and(
        eq(loginAttempts.email, email),
        eq(loginAttempts.succeeded, false),
        gt(loginAttempts.createdAt, since),
      ),
    );

  return failures?.total ?? 0;
}

/** Anota un intento, devuelve su id y, de paso, borra los de hace más de 24 horas. */
export async function recordAttempt(
  db: Db,
  email: string,
  ip: string | null,
  succeeded: boolean,
  now = new Date(),
): Promise<string> {
  const cutoff = new Date(now.getTime() - ATTEMPTS_RETENTION_MS);
  await db.delete(loginAttempts).where(lt(loginAttempts.createdAt, cutoff));

  const [row] = await db
    .insert(loginAttempts)
    .values({ email, ip, succeeded, createdAt: now })
    .returning({ id: loginAttempts.id });

  if (!row) throw new Error('No se pudo anotar el intento.');
  return row.id;
}

export async function markAttemptSucceeded(db: Db, id: string): Promise<void> {
  await db.update(loginAttempts).set({ succeeded: true }).where(eq(loginAttempts.id, id));
}

export async function forgetAttempt(db: Db, id: string): Promise<void> {
  await db.delete(loginAttempts).where(eq(loginAttempts.id, id));
}

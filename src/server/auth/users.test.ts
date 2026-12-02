import { beforeAll, beforeEach, describe, expect, it } from 'vitest';

import { loginAttempts } from '../db/schema';
import { createTestDb, resetTestDb } from '../db/testing';
import type { Db } from '../db/types';
import {
  countRecentFailures,
  findUserByEmail,
  LOCK_THRESHOLD,
  recordAttempt,
  updatePassword,
  upsertUserWithTemporaryPassword,
} from './users';

const EMAIL = 'luciana@kora.test';
const NOW = new Date('2026-12-02T12:00:00Z');
const minutesAgo = (minutes: number) => new Date(NOW.getTime() - minutes * 60_000);

let db: Db;

const isLocked = async (email: string) =>
  (await countRecentFailures(db, email, NOW)) >= LOCK_THRESHOLD;

beforeAll(async () => {
  db = await createTestDb();
});

beforeEach(async () => {
  await resetTestDb(db);
});

async function failures(count: number, at: Date) {
  await db
    .insert(loginAttempts)
    .values(
      Array.from({ length: count }, () => ({ email: EMAIL, succeeded: false, createdAt: at })),
    );
}

describe('bloqueo por intentos', () => {
  it('4 fallos no bloquean', async () => {
    await failures(4, minutesAgo(1));

    expect(await isLocked(EMAIL)).toBe(false);
  });

  it('5 fallos en 15 minutos bloquean', async () => {
    await failures(5, minutesAgo(10));

    expect(await isLocked(EMAIL)).toBe(true);
  });

  it('fallos de hace más de 15 minutos ya no cuentan', async () => {
    await failures(5, minutesAgo(16));

    expect(await isLocked(EMAIL)).toBe(false);
  });

  it('un login exitoso reinicia la cuenta de fallos', async () => {
    await failures(4, minutesAgo(5));
    await db
      .insert(loginAttempts)
      .values({ email: EMAIL, succeeded: true, createdAt: minutesAgo(4) });
    await failures(1, minutesAgo(3));

    expect(await isLocked(EMAIL)).toBe(false);
  });

  it('los fallos de otro email no cuentan', async () => {
    await failures(5, minutesAgo(1));

    expect(await isLocked('otra@kora.test')).toBe(false);
  });

  it('registrar un intento purga los de más de 24 horas', async () => {
    await failures(3, minutesAgo(25 * 60));

    await recordAttempt(db, EMAIL, '1.2.3.4', true, NOW);

    expect(await db.select().from(loginAttempts)).toHaveLength(1);
  });
});

describe('usuarios', () => {
  it('crear guarda el email en minúsculas y pide cambiar la contraseña', async () => {
    await upsertUserWithTemporaryPassword(db, 'Luciana@Kora.test', 'Luciana', 'hash-1');

    expect(await findUserByEmail(db, EMAIL)).toMatchObject({
      name: 'Luciana',
      passwordHash: 'hash-1',
      mustChangePassword: true,
    });
  });

  it('volver a crear un usuario existente resetea su contraseña', async () => {
    const first = await upsertUserWithTemporaryPassword(db, EMAIL, 'Luciana', 'hash-1');
    await updatePassword(db, first.id, 'hash-propio');

    const again = await upsertUserWithTemporaryPassword(db, EMAIL, 'Luciana', 'hash-2');

    expect(again.id).toBe(first.id);
    expect(await findUserByEmail(db, EMAIL)).toMatchObject({
      passwordHash: 'hash-2',
      mustChangePassword: true,
    });
  });

  it('cambiar la contraseña quita la obligación de cambiarla', async () => {
    const user = await upsertUserWithTemporaryPassword(db, EMAIL, 'Luciana', 'hash-1');

    await updatePassword(db, user.id, 'hash-propio');

    expect(await findUserByEmail(db, EMAIL)).toMatchObject({ mustChangePassword: false });
  });
});

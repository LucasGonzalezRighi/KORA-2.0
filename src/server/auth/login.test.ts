import { count } from 'drizzle-orm';
import { beforeAll, beforeEach, describe, expect, it } from 'vitest';

import { createTestDb, resetTestDb } from '../db/testing';
import { loginAttempts } from '../db/schema';
import type { Db } from '../db/types';
import { attemptLogin, changePassword, PASSWORD_MIN_LENGTH } from './login';
import { hashPassword, verifyPassword } from './password';
import { findUserById, LOCK_THRESHOLD, upsertUserWithTemporaryPassword } from './users';

const EMAIL = 'luciana@kora.test';
const PASSWORD = 'temporal-de-prueba';

let db: Db;

beforeAll(async () => {
  db = await createTestDb();
});

beforeEach(async () => {
  await resetTestDb(db);
});

async function createUser() {
  return upsertUserWithTemporaryPassword(db, EMAIL, 'Luciana', await hashPassword(PASSWORD));
}

async function failTimes(times: number) {
  for (let i = 0; i < times; i++) {
    await attemptLogin(db, { email: EMAIL, password: 'equivocada', ip: null });
  }
}

async function attemptsRecorded() {
  const [row] = await db.select({ total: count() }).from(loginAttempts);
  return row?.total ?? 0;
}

describe('attemptLogin', () => {
  it('entra con la contraseña correcta, sin importar mayúsculas ni espacios del email', async () => {
    const user = await createUser();

    const result = await attemptLogin(db, {
      email: '  Luciana@Kora.TEST ',
      password: PASSWORD,
      ip: '203.0.113.7',
    });

    expect(result).toMatchObject({ ok: true, value: { id: user.id } });
  });

  it('rechaza una contraseña incorrecta', async () => {
    await createUser();

    const result = await attemptLogin(db, { email: EMAIL, password: 'equivocada', ip: null });

    expect(result).toEqual({ ok: false, code: 'INVALID_CREDENTIALS' });
  });

  it('un email que no existe da el mismo error que una contraseña incorrecta', async () => {
    const result = await attemptLogin(db, {
      email: 'nadie@kora.test',
      password: PASSWORD,
      ip: null,
    });

    expect(result).toEqual({ ok: false, code: 'INVALID_CREDENTIALS' });
  });

  it('anota cada intento verificado, salga bien o mal', async () => {
    await createUser();
    await failTimes(2);
    await attemptLogin(db, { email: EMAIL, password: PASSWORD, ip: null });

    expect(await attemptsRecorded()).toBe(3);
  });

  it('después de LOCK_THRESHOLD fallos bloquea, aunque la contraseña sea la correcta', async () => {
    await createUser();
    await failTimes(LOCK_THRESHOLD);

    const result = await attemptLogin(db, { email: EMAIL, password: PASSWORD, ip: null });

    expect(result).toEqual({ ok: false, code: 'LOCKED' });
  });

  it('los intentos durante el bloqueo no se anotan, así no lo estiran', async () => {
    await createUser();
    await failTimes(LOCK_THRESHOLD + 3);

    expect(await attemptsRecorded()).toBe(LOCK_THRESHOLD);
  });

  it('muchos intentos a la vez no verifican más de LOCK_THRESHOLD contraseñas', async () => {
    await createUser();

    const results = await Promise.all(
      Array.from({ length: 20 }, () =>
        attemptLogin(db, { email: EMAIL, password: 'equivocada', ip: null }),
      ),
    );

    const verified = results.filter(
      (result) => !result.ok && result.code === 'INVALID_CREDENTIALS',
    );
    expect(verified.length).toBeLessThanOrEqual(LOCK_THRESHOLD);
  });

  it('el bloqueo se levanta cuando pasan los 15 minutos', async () => {
    await createUser();
    await failTimes(LOCK_THRESHOLD);

    const later = new Date(Date.now() + 16 * 60_000);
    const result = await attemptLogin(db, { email: EMAIL, password: PASSWORD, ip: null }, later);

    expect(result.ok).toBe(true);
  });
});

describe('changePassword', () => {
  const NEXT = 'una-contraseña-nueva';

  it('cambia la contraseña y saca la marca de temporal', async () => {
    const user = await createUser();

    const result = await changePassword(db, user.id, { current: PASSWORD, next: NEXT });

    expect(result.ok).toBe(true);
    const updated = await findUserById(db, user.id);
    expect(updated?.mustChangePassword).toBe(false);
    expect(await verifyPassword(NEXT, updated?.passwordHash ?? '')).toBe(true);
  });

  it('pide la contraseña actual', async () => {
    const user = await createUser();

    const result = await changePassword(db, user.id, { current: 'equivocada', next: NEXT });

    expect(result).toEqual({ ok: false, code: 'INVALID_CREDENTIALS' });
  });

  it(`la nueva tiene que tener al menos ${PASSWORD_MIN_LENGTH} caracteres`, async () => {
    const user = await createUser();

    const result = await changePassword(db, user.id, {
      current: PASSWORD,
      next: 'x'.repeat(PASSWORD_MIN_LENGTH - 1),
    });

    expect(result).toEqual({ ok: false, code: 'VALIDATION_ERROR' });
  });

  it('la nueva no puede ser la misma que la actual', async () => {
    const user = await createUser();

    const result = await changePassword(db, user.id, { current: PASSWORD, next: PASSWORD });

    expect(result).toEqual({ ok: false, code: 'VALIDATION_ERROR' });
  });
});

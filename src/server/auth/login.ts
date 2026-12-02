import type { Db } from '../db/types';
import type { Result } from '../result';
import { generateTemporaryPassword, hashPassword, verifyPassword } from './password';
import {
  findUserByEmail,
  findUserById,
  isLocked,
  normalizeEmail,
  recordAttempt,
  updatePassword,
  type UserRow,
} from './users';

/** Mínimo de una contraseña elegida desde el panel. */
export const PASSWORD_MIN_LENGTH = 10;
/** Tope para no hashear textos enormes (scrypt es caro a propósito). */
export const PASSWORD_MAX_LENGTH = 200;

/**
 * Hash de relleno para los emails que no existen: se verifica igual contra
 * él, así el tiempo de respuesta no delata qué cuentas hay. Se calcula una
 * sola vez, la primera que hace falta.
 */
let fillerHash: Promise<string> | null = null;
const getFillerHash = () => (fillerHash ??= hashPassword(generateTemporaryPassword()));

/**
 * Un intento de login. Un email bloqueado no llega a verificar la contraseña,
 * y ese intento no se anota: si contara, quien insiste durante el bloqueo lo
 * estiraría sin fin. El error es el mismo exista o no la cuenta.
 */
export async function attemptLogin(
  db: Db,
  input: { email: string; password: string; ip: string | null },
  now = new Date(),
): Promise<Result<UserRow, 'INVALID_CREDENTIALS' | 'LOCKED'>> {
  const email = normalizeEmail(input.email);
  if (await isLocked(db, email, now)) return { ok: false, code: 'LOCKED' };

  const user = await findUserByEmail(db, email);
  const matches = await verifyPassword(
    input.password,
    user?.passwordHash ?? (await getFillerHash()),
  );
  const succeeded = !!user && matches;

  await recordAttempt(db, email, input.ip, succeeded);
  return succeeded && user ? { ok: true, value: user } : { ok: false, code: 'INVALID_CREDENTIALS' };
}

/**
 * Cambia la contraseña desde el panel. Pide la actual (también cuando es la
 * temporal) y deja la cuenta sin la marca de "cambiar al entrar".
 */
export async function changePassword(
  db: Db,
  userId: string,
  input: { current: string; next: string },
): Promise<Result<void, 'NOT_FOUND' | 'INVALID_CREDENTIALS' | 'VALIDATION_ERROR'>> {
  const { current, next } = input;
  const validLength = next.length >= PASSWORD_MIN_LENGTH && next.length <= PASSWORD_MAX_LENGTH;
  if (!validLength || next === current) return { ok: false, code: 'VALIDATION_ERROR' };

  const user = await findUserById(db, userId);
  if (!user) return { ok: false, code: 'NOT_FOUND' };
  if (!(await verifyPassword(current, user.passwordHash))) {
    return { ok: false, code: 'INVALID_CREDENTIALS' };
  }

  await updatePassword(db, user.id, await hashPassword(next));
  return { ok: true, value: undefined };
}

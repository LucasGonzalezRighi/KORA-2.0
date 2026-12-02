import type { Db } from '../db/types';
import type { Result } from '../result';
import { generateTemporaryPassword, hashPassword, verifyPassword } from './password';
import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from './password-rules';
import {
  countRecentFailures,
  findUserByEmail,
  findUserById,
  forgetAttempt,
  LOCK_THRESHOLD,
  markAttemptSucceeded,
  normalizeEmail,
  recordAttempt,
  updatePassword,
  type UserRow,
} from './users';

export { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH };

/**
 * Hash de relleno para los emails que no existen: se verifica igual contra
 * él, así el tiempo de respuesta no delata qué cuentas hay. Se calcula una
 * sola vez, la primera que hace falta.
 */
let fillerHash: Promise<string> | null = null;
const getFillerHash = () => (fillerHash ??= hashPassword(generateTemporaryPassword()));

/**
 * Un intento de login. El error es el mismo exista o no la cuenta.
 *
 * El intento se anota como fallido *antes* de verificar la contraseña, y
 * recién después se cuentan los fallos: así los pedidos que llegan a la vez
 * se ven entre sí, y una ráfaga no puede probar más de `LOCK_THRESHOLD`
 * contraseñas. Un intento que llega con el email bloqueado se borra sin
 * verificar: si contara, quien insiste durante el bloqueo lo estiraría sin fin.
 */
export async function attemptLogin(
  db: Db,
  input: { email: string; password: string; ip: string | null },
  now = new Date(),
): Promise<Result<UserRow, 'INVALID_CREDENTIALS' | 'LOCKED'>> {
  const email = normalizeEmail(input.email);
  const attemptId = await recordAttempt(db, email, input.ip, false, now);

  // La cuenta incluye este intento: bloquea a partir del `LOCK_THRESHOLD + 1`.
  if ((await countRecentFailures(db, email, now)) > LOCK_THRESHOLD) {
    await forgetAttempt(db, attemptId);
    return { ok: false, code: 'LOCKED' };
  }

  const user = await findUserByEmail(db, email);
  const matches = await verifyPassword(
    input.password,
    user?.passwordHash ?? (await getFillerHash()),
  );
  if (!user || !matches) return { ok: false, code: 'INVALID_CREDENTIALS' };

  await markAttemptSucceeded(db, attemptId);
  return { ok: true, value: user };
}

/**
 * Cambia la contraseña desde el panel. Pide la actual (también cuando es la
 * temporal) y deja la cuenta sin la marca de "cambiar al entrar". Cierra las
 * demás sesiones: devuelve la versión de sesión nueva, para renovar la propia.
 */
export async function changePassword(
  db: Db,
  userId: string,
  input: { current: string; next: string },
): Promise<Result<number, 'NOT_FOUND' | 'INVALID_CREDENTIALS' | 'VALIDATION_ERROR'>> {
  const { current, next } = input;
  const validLength = next.length >= PASSWORD_MIN_LENGTH && next.length <= PASSWORD_MAX_LENGTH;
  if (!validLength || next === current) return { ok: false, code: 'VALIDATION_ERROR' };

  const user = await findUserById(db, userId);
  if (!user) return { ok: false, code: 'NOT_FOUND' };
  if (!(await verifyPassword(current, user.passwordHash))) {
    return { ok: false, code: 'INVALID_CREDENTIALS' };
  }

  return { ok: true, value: await updatePassword(db, user.id, await hashPassword(next)) };
}

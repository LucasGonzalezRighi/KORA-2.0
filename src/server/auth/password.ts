import { randomBytes, scrypt, timingSafeEqual, type ScryptOptions } from 'node:crypto';

/**
 * Contraseñas con scrypt de Node: sin dependencias y lento a propósito, para
 * que probar contraseñas de a millones sea caro.
 *
 * Formato guardado: `scrypt$<sal base64>$<hash base64>`.
 */

const KEY_LENGTH = 64;
const SCRYPT_OPTIONS: ScryptOptions = { N: 16_384, r: 8, p: 1 };
const PREFIX = 'scrypt';

function derive(plain: string, salt: Buffer): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(plain, salt, KEY_LENGTH, SCRYPT_OPTIONS, (error, key) =>
      error ? reject(error) : resolve(key),
    );
  });
}

export async function hashPassword(plain: string): Promise<string> {
  const salt = randomBytes(16);
  const hash = await derive(plain, salt);
  return [PREFIX, salt.toString('base64'), hash.toString('base64')].join('$');
}

export async function verifyPassword(plain: string, stored: string): Promise<boolean> {
  const [prefix, salt, hash] = stored.split('$');
  if (prefix !== PREFIX || !salt || !hash) return false;

  const expected = Buffer.from(hash, 'base64');
  const actual = await derive(plain, Buffer.from(salt, 'base64'));
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

/** Para las cuentas nuevas o reseteadas: 16 caracteres al azar. */
export function generateTemporaryPassword(): string {
  return randomBytes(12).toString('base64url');
}

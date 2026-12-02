import { z } from 'zod';

import { hashPassword, generateTemporaryPassword } from '../auth/password';
import { normalizeEmail, upsertUserWithTemporaryPassword } from '../auth/users';
import { getDb } from '../db/client';
import { loadDatabaseUrl } from './env';

/**
 * `npm run admin:usuario -- <email> "<Nombre>"`
 *
 * Crea una cuenta del panel, o le resetea la contraseña si ya existe. Imprime
 * una contraseña temporal: el panel pide cambiarla en el primer ingreso.
 */
async function main() {
  const [rawEmail, rawName] = process.argv.slice(2);
  const email = z
    .string()
    .email()
    .safeParse(normalizeEmail(rawEmail ?? ''));
  const name = rawName?.trim();

  if (!email.success || !name) {
    console.error('Uso: npm run admin:usuario -- <email> "<Nombre>"');
    process.exit(1);
  }

  loadDatabaseUrl();
  const db = getDb();
  if (!db) throw new Error('Falta DATABASE_URL.');

  const password = generateTemporaryPassword();
  await upsertUserWithTemporaryPassword(db, email.data, name, await hashPassword(password));

  console.log(`Usuario: ${email.data} (${name})`);
  console.log(`Contraseña temporal: ${password}`);
  console.log('Al entrar, el panel le va a pedir que la cambie.');
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});

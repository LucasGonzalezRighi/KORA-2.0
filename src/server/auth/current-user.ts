import 'server-only';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import { ROUTES_ADMIN } from '@/constants/routes.admin';

import { getDb } from '../db/client';
import { SESSION_COOKIE, readSessionSecret, verifySession } from './session';
import { findUserById } from './users';

export type AdminUser = {
  id: string;
  email: string;
  name: string;
  mustChangePassword: boolean;
};

/**
 * Quién está usando el panel: la cookie firmada y el usuario confirmado en la
 * base. Borrar una cuenta, o cambiarle la contraseña, deja afuera sus sesiones
 * en el acto. `null` si no hay sesión, base o secreto.
 */
export async function getCurrentUser(): Promise<AdminUser | null> {
  const db = getDb();
  const secret = readSessionSecret();
  if (!db || !secret) return null;

  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const session = await verifySession(token, secret);
  if (!session) return null;

  const user = await findUserById(db, session.userId);
  if (!user || user.sessionVersion !== session.version) return null;

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    mustChangePassword: user.mustChangePassword,
  };
}

/**
 * Para las páginas del panel: sin sesión manda al login; con la contraseña
 * temporal todavía puesta, a cambiarla (salvo en esa misma página).
 */
export async function requireUser(options?: { allowPasswordChange?: boolean }): Promise<AdminUser> {
  const user = await getCurrentUser();
  if (!user) redirect(ROUTES_ADMIN.login);
  if (user.mustChangePassword && !options?.allowPasswordChange) redirect(ROUTES_ADMIN.password);
  return user;
}

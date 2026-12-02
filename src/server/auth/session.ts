import { SignJWT, jwtVerify } from 'jose';

/**
 * Sesión del panel: un JWT firmado (HS256) en una cookie `httpOnly`. Solo
 * lleva el id del usuario; cada pedido confirma en la base que siga existiendo.
 *
 * Sin `server-only` ni APIs de Node: lo usa también el middleware, que corre
 * en Edge.
 */

export const SESSION_COOKIE = 'kora_admin';
export const SESSION_MAX_AGE_S = 60 * 60 * 24 * 7;
export const SESSION_SECRET_MIN_LENGTH = 32;

const keyFrom = (secret: string) => new TextEncoder().encode(secret);

export function signSession(userId: string, secret: string): Promise<string> {
  return new SignJWT({})
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(userId)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE_S}s`)
    .sign(keyFrom(secret));
}

export async function verifySession(
  token: string | undefined,
  secret: string,
): Promise<{ userId: string } | null> {
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, keyFrom(secret), { algorithms: ['HS256'] });
    return payload.sub ? { userId: payload.sub } : null;
  } catch {
    return null;
  }
}

/** Opciones de la cookie: solo HTTPS en producción, y nunca legible desde JS. */
export function sessionCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    maxAge: SESSION_MAX_AGE_S,
  };
}

/** El secreto de la firma, o `null` si falta o es corto (el panel no arranca). */
export function readSessionSecret(): string | null {
  const secret = process.env.SESSION_SECRET;
  return secret && secret.length >= SESSION_SECRET_MIN_LENGTH ? secret : null;
}

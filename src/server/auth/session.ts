import { SignJWT, jwtVerify } from 'jose';

/**
 * Sesión del panel: un JWT firmado (HS256) en una cookie `httpOnly`. Lleva el
 * id del usuario y su versión de sesión; cada pedido confirma en la base que
 * la cuenta siga existiendo y que la versión siga siendo esa.
 *
 * Sin `server-only` ni APIs de Node: lo usa también el middleware, que corre
 * en Edge.
 */

export const SESSION_COOKIE = 'kora_admin';
export const SESSION_MAX_AGE_S = 60 * 60 * 24 * 7;
export const SESSION_SECRET_MIN_LENGTH = 32;

export type SessionClaims = { userId: string; version: number };

const keyFrom = (secret: string) => new TextEncoder().encode(secret);

/**
 * El entorno para el que vale una sesión. Las bases de preview copian las
 * cuentas de producción con los mismos ids: sin esto, una sesión abierta en
 * un preview serviría en producción si los dos comparten el secreto.
 */
export function sessionAudience(): string {
  return process.env.VERCEL_ENV ?? 'development';
}

export function signSession(
  claims: SessionClaims,
  secret: string,
  audience = sessionAudience(),
): Promise<string> {
  return new SignJWT({ v: claims.version })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(claims.userId)
    .setAudience(audience)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE_S}s`)
    .sign(keyFrom(secret));
}

export async function verifySession(
  token: string | undefined,
  secret: string,
  audience = sessionAudience(),
): Promise<SessionClaims | null> {
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, keyFrom(secret), {
      algorithms: ['HS256'],
      audience,
    });
    const version = payload.v;
    return payload.sub && typeof version === 'number' ? { userId: payload.sub, version } : null;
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

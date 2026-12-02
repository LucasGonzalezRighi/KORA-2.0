import { z } from 'zod';

import { apiError, apiOk, readJson } from '@/server/auth/guard';
import { attemptLogin, PASSWORD_MAX_LENGTH } from '@/server/auth/login';
import { isSameOrigin } from '@/server/auth/origin';
import {
  readSessionSecret,
  SESSION_COOKIE,
  sessionCookieOptions,
  signSession,
} from '@/server/auth/session';
import { getDb } from '@/server/db/client';

/** Login (`POST`) y logout (`DELETE`) del panel. */

const loginSchema = z.object({
  email: z.string().trim().min(1).max(254),
  password: z.string().min(1).max(PASSWORD_MAX_LENGTH),
});

/** La IP de quien pide, para el registro de intentos. En Vercel la pone el proxy. */
function clientIp(request: Request): string | null {
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  return forwarded || request.headers.get('x-real-ip');
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return apiError('FORBIDDEN_ORIGIN');

  const db = getDb();
  if (!db) return apiError('DB_NOT_CONFIGURED');
  const secret = readSessionSecret();
  if (!secret) return apiError('SESSION_NOT_CONFIGURED');

  const input = await readJson(request, loginSchema);
  if (!input) return apiError('VALIDATION_ERROR');

  const result = await attemptLogin(db, { ...input, ip: clientIp(request) });
  if (!result.ok) return apiError(result.code);

  const user = result.value;
  const response = apiOk({ mustChangePassword: user.mustChangePassword });
  const token = await signSession({ userId: user.id, version: user.sessionVersion }, secret);
  response.cookies.set(SESSION_COOKIE, token, sessionCookieOptions());
  return response;
}

export async function DELETE(request: Request) {
  if (!isSameOrigin(request)) return apiError('FORBIDDEN_ORIGIN');

  const response = apiOk();
  response.cookies.set(SESSION_COOKIE, '', { ...sessionCookieOptions(), maxAge: 0 });
  return response;
}

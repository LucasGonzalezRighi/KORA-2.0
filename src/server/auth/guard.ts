import 'server-only';

import { NextResponse } from 'next/server';
import type { z } from 'zod';

import { getDb } from '../db/client';
import type { Db } from '../db/types';
import { getCurrentUser, type AdminUser } from './current-user';
import { isSameOrigin } from './origin';

/**
 * Códigos de error del BFF del panel. El panel los traduce con su
 * diccionario: la API no manda texto para mostrar.
 */
export type AdminErrorCode =
  | 'VALIDATION_ERROR'
  | 'INVALID_CREDENTIALS'
  | 'UNAUTHORIZED'
  | 'PASSWORD_CHANGE_REQUIRED'
  | 'FORBIDDEN_ORIGIN'
  | 'NOT_FOUND'
  | 'SLUG_TAKEN'
  | 'SLUG_LOCKED'
  | 'NOT_PUBLISHED'
  | 'CONFLICT'
  | 'FILE_TOO_LARGE'
  | 'FILE_TYPE'
  | 'INCOMPLETE'
  | 'LOCKED'
  | 'DB_NOT_CONFIGURED'
  | 'BLOB_NOT_CONFIGURED'
  | 'SESSION_NOT_CONFIGURED';

const STATUS: Record<AdminErrorCode, number> = {
  VALIDATION_ERROR: 400,
  INVALID_CREDENTIALS: 401,
  UNAUTHORIZED: 401,
  PASSWORD_CHANGE_REQUIRED: 403,
  FORBIDDEN_ORIGIN: 403,
  NOT_FOUND: 404,
  SLUG_TAKEN: 409,
  SLUG_LOCKED: 409,
  NOT_PUBLISHED: 409,
  CONFLICT: 409,
  FILE_TOO_LARGE: 413,
  FILE_TYPE: 415,
  INCOMPLETE: 422,
  LOCKED: 429,
  DB_NOT_CONFIGURED: 503,
  BLOB_NOT_CONFIGURED: 503,
  SESSION_NOT_CONFIGURED: 503,
};

export function apiError(code: AdminErrorCode, extra?: Record<string, unknown>): NextResponse {
  return NextResponse.json({ ok: false, code, ...extra }, { status: STATUS[code] });
}

export function apiOk(data?: Record<string, unknown>, status = 200): NextResponse {
  return NextResponse.json({ ok: true, ...data }, { status });
}

/** El cuerpo JSON validado con `schema`, o `null` si no es JSON o no cumple. */
export async function readJson<T>(
  request: Request,
  schema: z.ZodType<T, z.ZodTypeDef, unknown>,
): Promise<T | null> {
  try {
    const parsed = schema.safeParse(await request.json());
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

const MUTATING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

export type AdminContext<P> = { request: Request; user: AdminUser; db: Db; params: P };

/**
 * Envuelve un Route Handler del panel. En orden: que haya base, que el pedido
 * venga del propio sitio (si modifica), que haya sesión y que no quede una
 * contraseña temporal por cambiar.
 */
export function withAdmin<P = Record<string, never>>(
  handler: (context: AdminContext<P>) => Promise<Response>,
  options?: { allowPasswordChange?: boolean },
) {
  return async (request: Request, route: { params: Promise<P> }): Promise<Response> => {
    const db = getDb();
    if (!db) return apiError('DB_NOT_CONFIGURED');

    if (MUTATING_METHODS.has(request.method) && !isSameOrigin(request)) {
      return apiError('FORBIDDEN_ORIGIN');
    }

    const user = await getCurrentUser();
    if (!user) return apiError('UNAUTHORIZED');
    if (user.mustChangePassword && !options?.allowPasswordChange) {
      return apiError('PASSWORD_CHANGE_REQUIRED');
    }

    return handler({ request, user, db, params: await route.params });
  };
}

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { ROUTES_ADMIN } from '@/constants/routes.admin';
import { DEFAULT_LOCALE, LOCALE_CODES } from '@/i18n/config';
import { readSessionSecret, SESSION_COOKIE, verifySession } from '@/server/auth/session';

/**
 * Redirige cualquier ruta sin prefijo de idioma al idioma que corresponda:
 * el que pide el navegador si lo tenemos, si no el default.
 *
 * El panel (`/admin`) no lleva idioma: se protege con la sesión.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === ROUTES_ADMIN.home || pathname.startsWith(`${ROUTES_ADMIN.home}/`)) {
    return guardAdmin(request);
  }

  const hasLocale = LOCALE_CODES.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );

  if (hasLocale) return NextResponse.next();

  const locale = resolvePreferredLocale(request.headers.get('accept-language'));
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`;

  return NextResponse.redirect(url);
}

/**
 * Sin una sesión firmada, al login. Es un primer filtro barato (sin base): la
 * página y cada Route Handler confirman además que la cuenta siga existiendo.
 * Sin `SESSION_SECRET` deja pasar, y el login muestra qué falta configurar.
 */
async function guardAdmin(request: NextRequest) {
  const secret = readSessionSecret();
  if (request.nextUrl.pathname === ROUTES_ADMIN.login || !secret) return NextResponse.next();

  const session = await verifySession(request.cookies.get(SESSION_COOKIE)?.value, secret);
  if (session) return NextResponse.next();

  return NextResponse.redirect(new URL(ROUTES_ADMIN.login, request.url));
}

/** Primera coincidencia del `Accept-Language` con un idioma soportado. */
function resolvePreferredLocale(header: string | null): string {
  if (!header) return DEFAULT_LOCALE;

  const requested = header
    .split(',')
    .map((part) => part.split(';')[0]?.trim().slice(0, 2).toLowerCase())
    .filter((code): code is string => Boolean(code));

  return (
    requested.find((code) => (LOCALE_CODES as readonly string[]).includes(code)) ?? DEFAULT_LOCALE
  );
}

export const config = {
  /** Todo menos assets, rutas internas de Next y el BFF. */
  matcher: ['/((?!api|_next|brand|images|favicon.ico|robots.txt|sitemap.xml).*)'],
};

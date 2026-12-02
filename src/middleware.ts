import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { ROUTES_ADMIN } from '@/constants/routes.admin';
import { ROUTES_API } from '@/constants/routes.api';
import { DEFAULT_LOCALE, LOCALE_CODES } from '@/i18n/config';
import type { AdminErrorCode } from '@/server/auth/guard';
import { readSessionSecret, SESSION_COOKIE, verifySession } from '@/server/auth/session';

/**
 * Rutas de la API del panel que pasan sin sesión: el login (y el logout), y la
 * vista previa, que es una navegación y su handler manda al login.
 */
const OPEN_ADMIN_API = new Set<string>([
  ROUTES_API.admin.session,
  ROUTES_API.admin.previewBase,
  ROUTES_API.admin.previewExit,
]);

/**
 * Redirige cualquier ruta sin prefijo de idioma al idioma que corresponda:
 * el que pide el navegador si lo tenemos, si no el default.
 *
 * El panel (`/admin`) y su API no llevan idioma: se protegen con la sesión.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith(`${ROUTES_API.admin.root}/`)) return guardAdminApi(request);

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
  if (request.nextUrl.pathname === ROUTES_ADMIN.login) return NextResponse.next();
  if (await hasSignedSession(request)) return NextResponse.next();

  return NextResponse.redirect(new URL(ROUTES_ADMIN.login, request.url));
}

/**
 * La misma primera barrera para la API del panel, que responde 401 en JSON.
 * Es una segunda capa: cada handler va envuelto en `withAdmin` igual.
 */
async function guardAdminApi(request: NextRequest) {
  if (OPEN_ADMIN_API.has(request.nextUrl.pathname)) return NextResponse.next();
  if (await hasSignedSession(request)) return NextResponse.next();

  const code: AdminErrorCode = 'UNAUTHORIZED';
  return NextResponse.json({ ok: false, code }, { status: 401 });
}

/** Una cookie de sesión con firma válida. Sin secreto configurado, deja pasar. */
async function hasSignedSession(request: NextRequest): Promise<boolean> {
  const secret = readSessionSecret();
  if (!secret) return true;

  return !!(await verifySession(request.cookies.get(SESSION_COOKIE)?.value, secret));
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
  /**
   * Todo menos assets, rutas internas de Next y el BFF; de la API, solo la del
   * panel. Tienen que ser literales: Next los lee sin ejecutar el archivo.
   */
  matcher: [
    '/((?!api|_next|brand|images|favicon.ico|robots.txt|sitemap.xml).*)',
    '/api/admin/:path*',
  ],
};

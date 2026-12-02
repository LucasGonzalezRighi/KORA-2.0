/**
 * ¿El pedido viene del propio sitio? Defensa contra CSRF en los métodos que
 * modifican, además de la cookie `sameSite=lax`.
 *
 * Compara el host del `Origin` con el del pedido. Detrás del proxy de Vercel
 * el host real viene en `x-forwarded-host`. Sin `Origin` se rechaza: los
 * navegadores lo mandan siempre en los POST, PUT, PATCH y DELETE.
 */
export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  const host =
    request.headers.get('x-forwarded-host')?.split(',')[0]?.trim() ?? request.headers.get('host');
  if (!origin || !host) return false;

  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

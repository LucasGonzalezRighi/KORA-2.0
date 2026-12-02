import { NextRequest } from 'next/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { signSession } from '@/server/auth/session';

import { config, middleware } from './middleware';

const SECRET = 's'.repeat(40);
const SITE = 'https://kora.test';

beforeEach(() => {
  vi.stubEnv('SESSION_SECRET', SECRET);
  vi.stubEnv('VERCEL_ENV', undefined);
});

function request(
  path: string,
  { method = 'GET', cookie }: { method?: string; cookie?: string } = {},
) {
  const headers = new Headers();
  if (cookie) headers.set('cookie', `kora_admin=${cookie}`);
  return new NextRequest(`${SITE}${path}`, { method, headers });
}

/** `NextResponse.next()`: el pedido sigue hasta la página o el handler. */
const passes = (response: Response) => response.headers.get('x-middleware-next') === '1';

describe('middleware de la API del panel', () => {
  it('el matcher incluye la API del panel', () => {
    expect(config.matcher).toContain('/api/admin/:path*');
  });

  it('sin sesión responde 401 sin llegar al handler', async () => {
    const response = await middleware(request('/api/admin/posts', { method: 'POST' }));

    expect(response.status).toBe(401);
    expect(await response.json()).toEqual({ ok: false, code: 'UNAUTHORIZED' });
  });

  it('con una sesión firmada deja pasar', async () => {
    const cookie = await signSession({ userId: 'user-1', version: 0 }, SECRET);

    expect(passes(await middleware(request('/api/admin/posts', { cookie })))).toBe(true);
  });

  it('el login, la vista previa y su salida pasan sin sesión: las resuelven sus handlers', async () => {
    for (const path of ['/api/admin/session', '/api/admin/preview', '/api/admin/preview/exit']) {
      expect(passes(await middleware(request(path, { method: 'POST' }))), path).toBe(true);
    }
  });

  it('sin SESSION_SECRET deja pasar: los handlers responden que falta configurarlo', async () => {
    vi.stubEnv('SESSION_SECRET', undefined);

    expect(passes(await middleware(request('/api/admin/posts')))).toBe(true);
  });
});

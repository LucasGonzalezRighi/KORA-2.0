import { describe, expect, it } from 'vitest';

import { isSameOrigin } from './origin';

const request = (headers: Record<string, string>) =>
  new Request('https://www.korateam.com.ar/api/admin/posts', { method: 'POST', headers });

describe('isSameOrigin', () => {
  it('acepta un pedido del propio sitio', () => {
    expect(
      isSameOrigin(request({ origin: 'https://www.korateam.com.ar', host: 'www.korateam.com.ar' })),
    ).toBe(true);
  });

  it('usa el host reenviado por el proxy de Vercel', () => {
    expect(
      isSameOrigin(
        request({
          origin: 'https://kora-git-rama.vercel.app',
          host: 'interno',
          'x-forwarded-host': 'kora-git-rama.vercel.app',
        }),
      ),
    ).toBe(true);
  });

  it('rechaza un pedido de otro sitio', () => {
    expect(isSameOrigin(request({ origin: 'https://evil.com', host: 'www.korateam.com.ar' }))).toBe(
      false,
    );
  });

  it('rechaza un pedido sin Origin', () => {
    expect(isSameOrigin(request({ host: 'www.korateam.com.ar' }))).toBe(false);
  });
});

import { SignJWT } from 'jose';
import { describe, expect, it } from 'vitest';

import { signSession, verifySession } from './session';

const SECRET = 'a'.repeat(32);

describe('sesión', () => {
  it('un token firmado devuelve su usuario', async () => {
    const token = await signSession('user-1', SECRET);

    expect(await verifySession(token, SECRET)).toEqual({ userId: 'user-1' });
  });

  it('un token firmado con otro secreto no vale', async () => {
    const token = await signSession('user-1', 'b'.repeat(32));

    expect(await verifySession(token, SECRET)).toBeNull();
  });

  it('un token vencido no vale', async () => {
    const expired = await new SignJWT({})
      .setProtectedHeader({ alg: 'HS256' })
      .setSubject('user-1')
      .setExpirationTime(Math.floor(Date.now() / 1000) - 60)
      .sign(new TextEncoder().encode(SECRET));

    expect(await verifySession(expired, SECRET)).toBeNull();
  });

  it('sin token no hay sesión', async () => {
    expect(await verifySession(undefined, SECRET)).toBeNull();
    expect(await verifySession('basura', SECRET)).toBeNull();
  });
});

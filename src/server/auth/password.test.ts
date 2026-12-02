import { describe, expect, it } from 'vitest';

import { generateTemporaryPassword, hashPassword, verifyPassword } from './password';

describe('contraseñas', () => {
  it('verifica la contraseña correcta y rechaza otra', async () => {
    const stored = await hashPassword('una clave larga');

    expect(await verifyPassword('una clave larga', stored)).toBe(true);
    expect(await verifyPassword('otra clave larga', stored)).toBe(false);
  });

  it('dos hashes de la misma clave son distintos (sal por usuario)', async () => {
    expect(await hashPassword('misma clave')).not.toBe(await hashPassword('misma clave'));
  });

  it('no guarda la clave en texto plano', async () => {
    expect(await hashPassword('secreta123')).not.toContain('secreta123');
  });

  it('un hash con formato roto no verifica, sin tirar error', async () => {
    expect(await verifyPassword('x', 'cualquier-cosa')).toBe(false);
  });

  it('las contraseñas temporales tienen 16 caracteres y no se repiten', () => {
    const first = generateTemporaryPassword();

    expect(first).toMatch(/^[A-Za-z0-9_-]{16}$/);
    expect(generateTemporaryPassword()).not.toBe(first);
  });
});

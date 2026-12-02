import { describe, expect, it } from 'vitest';

import { resolvePostSource } from './source';

describe('resolvePostSource', () => {
  it('sin base en local, usa las notas del seed', () => {
    expect(resolvePostSource({})).toBe('seed');
  });

  it('con base, lee de la base', () => {
    expect(resolvePostSource({ DATABASE_URL: 'postgres://x' })).toBe('database');
    expect(resolvePostSource({ DATABASE_URL: 'postgres://x', VERCEL: '1' })).toBe('database');
  });

  it('en Vercel sin base, corta con un mensaje que nombra la variable', () => {
    expect(() => resolvePostSource({ VERCEL: '1' })).toThrow(/DATABASE_URL/);
  });
});

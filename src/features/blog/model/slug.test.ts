import { describe, expect, it } from 'vitest';

import { slugify } from './slug';

describe('slugify', () => {
  it('saca tildes, signos y espacios', () => {
    expect(slugify('Si depende de una persona, ¿no es un proceso?')).toBe(
      'si-depende-de-una-persona-no-es-un-proceso',
    );
  });

  it('convierte la ñ y recorta los guiones de las puntas', () => {
    expect(slugify('  Año  Ñandú  ')).toBe('ano-nandu');
  });

  it('devuelve vacío si no queda nada alfanumérico', () => {
    expect(slugify('¡¡!!')).toBe('');
  });
});

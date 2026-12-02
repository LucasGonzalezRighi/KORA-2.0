import { describe, expect, it } from 'vitest';

import { isValidSlug, slugify, SLUG_MAX_LENGTH } from './slug';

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

describe('slugify con títulos largos', () => {
  it(`no pasa de SLUG_MAX_LENGTH y no termina en guion`, () => {
    const slug = slugify('palabra '.repeat(40));

    expect(slug.length).toBeLessThanOrEqual(SLUG_MAX_LENGTH);
    expect(slug).not.toMatch(/-$/);
  });
});

describe('isValidSlug', () => {
  it('acepta minúsculas, números y guiones simples', () => {
    expect(isValidSlug('radar-ia-edicion-14')).toBe(true);
  });

  it('rechaza mayúsculas, espacios, guiones dobles o en las puntas, y lo vacío', () => {
    for (const slug of ['Mi-nota', 'mi nota', 'mi--nota', '-mi-nota', 'mi-nota-', '']) {
      expect(isValidSlug(slug)).toBe(false);
    }
  });

  it('rechaza un slug más largo que SLUG_MAX_LENGTH', () => {
    expect(isValidSlug('a'.repeat(SLUG_MAX_LENGTH + 1))).toBe(false);
  });
});

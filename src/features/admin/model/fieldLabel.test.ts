import { describe, expect, it } from 'vitest';

import { fieldLabel } from './fieldLabel';

describe('fieldLabel', () => {
  it('nombra los campos sueltos', () => {
    expect(fieldLabel('title')).toBe('Título');
    expect(fieldLabel('cover')).toBe('Portada');
    expect(fieldLabel('subscribeTitle')).toBe('Titular de la suscripción');
  });

  it('nombra los elementos de una lista con su número, contando desde 1', () => {
    expect(fieldLabel('summary.0')).toBe('Resumen · viñeta 1');
    expect(fieldLabel('body.2.text')).toBe('Cuerpo · bloque 3');
    expect(fieldLabel('items.0.advice')).toBe('Novedad 1 · Consejo');
    expect(fieldLabel('steps.1.description')).toBe('Paso 2 · Descripción');
  });

  it('una lista vacía pide al menos un elemento', () => {
    expect(fieldLabel('body')).toBe('Cuerpo: agregá al menos un bloque');
    expect(fieldLabel('items')).toBe('Novedades: agregá al menos una');
    expect(fieldLabel('steps')).toBe('Qué hacer con esto: agregá al menos un paso');
  });

  it('el resumen del radar es un texto, no una lista', () => {
    expect(fieldLabel('summary')).toBe('Resumen');
  });

  it('una ruta desconocida se muestra tal cual', () => {
    expect(fieldLabel('otra.cosa')).toBe('otra.cosa');
  });
});

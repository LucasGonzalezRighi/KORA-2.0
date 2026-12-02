import { describe, expect, it } from 'vitest';

import { ROUTES_ADMIN } from '@/constants/routes.admin';

import { locksFields, recoveryFor } from './editorState';

describe('locksFields', () => {
  it('bloquea los campos mientras se publica, despublica, descarta o borra', () => {
    for (const busy of ['publish', 'unpublish', 'discard', 'delete'] as const) {
      expect(locksFields(busy), busy).toBe(true);
    }
  });

  it('no los bloquea mientras se guarda, se abre la vista previa o no pasa nada', () => {
    for (const busy of ['save', 'preview', null] as const) {
      expect(locksFields(busy), String(busy)).toBe(false);
    }
  });
});

describe('recoveryFor', () => {
  it('en el editor, una sesión vencida no saca de la página: ofrece entrar en otra pestaña', () => {
    expect(recoveryFor('UNAUTHORIZED', { keepPage: true })).toEqual({
      url: ROUTES_ADMIN.login,
      how: 'newTab',
    });
  });

  it('en el editor, la contraseña temporal también se cambia en otra pestaña', () => {
    expect(recoveryFor('PASSWORD_CHANGE_REQUIRED', { keepPage: true })).toEqual({
      url: ROUTES_ADMIN.password,
      how: 'newTab',
    });
  });

  it('fuera del editor, lleva directo a la página que corresponde', () => {
    expect(recoveryFor('UNAUTHORIZED', { keepPage: false })).toEqual({
      url: ROUTES_ADMIN.login,
      how: 'navigate',
    });
  });

  it('los demás errores no llevan a ningún lado', () => {
    expect(recoveryFor('CONFLICT', { keepPage: true })).toBeNull();
    expect(recoveryFor('NETWORK', { keepPage: false })).toBeNull();
  });
});

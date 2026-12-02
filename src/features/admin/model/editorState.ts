import { ROUTES_ADMIN } from '@/constants/routes.admin';

/**
 * Decisiones del editor que no dependen de React: cuándo se puede escribir y
 * qué hacer cuando la sesión se cae a mitad de una edición.
 */

/** Acciones cuya respuesta reemplaza lo que hay en pantalla. */
const REPLACES_FORM = new Set(['publish', 'unpublish', 'discard', 'delete']);

/**
 * ¿Se bloquean los campos? Mientras se publica, despublica, descarta o borra,
 * sí: lo que se escribiera en ese lapso no se publicaría y la respuesta lo
 * borraría de la pantalla. Guardar no bloquea: conserva lo que se siga
 * escribiendo como cambios sin guardar.
 */
export function locksFields(busy: string | null): boolean {
  return busy !== null && REPLACES_FORM.has(busy);
}

export type Recovery = { url: string; how: 'navigate' | 'newTab' };

/**
 * Adónde llevar a la persona si el BFF dice que la sesión venció o que falta
 * cambiar la contraseña. En el editor (`keepPage`), nunca fuera de la página:
 * se perdería lo que no se guardó. Ahí se ofrece entrar en otra pestaña; la
 * cookie es la misma, así que después Guardar funciona.
 */
export function recoveryFor(code: string, { keepPage }: { keepPage: boolean }): Recovery | null {
  const url =
    code === 'UNAUTHORIZED'
      ? ROUTES_ADMIN.login
      : code === 'PASSWORD_CHANGE_REQUIRED'
        ? ROUTES_ADMIN.password
        : null;

  return url ? { url, how: keepPage ? 'newTab' : 'navigate' } : null;
}

/**
 * Reglas de una contraseña elegida desde el panel. Sin dependencias: las usa
 * también el formulario del navegador, para avisar antes de enviar.
 */

export const PASSWORD_MIN_LENGTH = 10;

/** Tope para no hashear textos enormes (scrypt es caro a propósito). */
export const PASSWORD_MAX_LENGTH = 200;

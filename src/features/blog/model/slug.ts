/** Minúsculas, números y guiones simples: lo que entra en una URL sin escapar. */
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const SLUG_MAX_LENGTH = 100;

/**
 * Slug para la URL de una nota: minúsculas, sin tildes ni signos, palabras
 * separadas por guiones. "¿Año nuevo?" → "ano-nuevo". Un título muy largo se
 * corta en `SLUG_MAX_LENGTH`.
 */
export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .slice(0, SLUG_MAX_LENGTH)
    .replace(/^-+|-+$/g, '');
}

/** ¿Sirve como slug? Lo usan el BFF al guardar y el formulario del panel. */
export function isValidSlug(slug: string): boolean {
  return SLUG_PATTERN.test(slug) && slug.length <= SLUG_MAX_LENGTH;
}

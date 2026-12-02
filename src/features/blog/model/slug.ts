/**
 * Slug para la URL de una nota: minúsculas, sin tildes ni signos, palabras
 * separadas por guiones. "¿Año nuevo?" → "ano-nuevo".
 */
export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

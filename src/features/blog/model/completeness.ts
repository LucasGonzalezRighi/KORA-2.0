import { LOCALE_CODES, type Locale } from '@/i18n/config';

import type { PostContent } from './schema';

/** Listas que la publicación exige con al menos un elemento. */
const REQUIRED_LISTS = ['steps', 'summary', 'body', 'items'] as const;

function isLocalizedText(value: unknown): value is Record<Locale, string> {
  return (
    typeof value === 'object' &&
    value !== null &&
    LOCALE_CODES.every((locale) => typeof (value as Record<string, unknown>)[locale] === 'string')
  );
}

/**
 * Qué le falta a una nota para poder publicarse, por idioma.
 *
 * Cada entrada es la ruta del texto vacío (`'title'`, `'body.2.text'`). Lo que
 * no depende del idioma —la portada, una lista sin elementos— va una sola vez,
 * en español: es la pestaña donde se carga la estructura.
 */
export function missingFields(content: PostContent): Record<Locale, string[]> {
  const missing: Record<Locale, string[]> = { es: [], en: [], pt: [] };

  function visit(value: unknown, path: string[]): void {
    if (isLocalizedText(value)) {
      for (const locale of LOCALE_CODES) {
        if (value[locale].trim() === '') missing[locale].push(path.join('.'));
      }
      return;
    }

    if (Array.isArray(value)) {
      value.forEach((item, index) => visit(item, [...path, String(index)]));
      return;
    }

    if (typeof value === 'object' && value !== null) {
      for (const [key, child] of Object.entries(value)) visit(child, [...path, key]);
    }
  }

  if (content.cover.trim() === '') missing.es.push('cover');

  for (const list of REQUIRED_LISTS) {
    const value = (content as Record<string, unknown>)[list];
    if (Array.isArray(value) && value.length === 0) missing.es.push(list);
  }

  visit(content, []);

  return missing;
}

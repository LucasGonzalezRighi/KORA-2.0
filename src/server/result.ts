import type { Locale } from '@/i18n/config';

/**
 * Resultado de una operación del panel que puede fallar por una regla de
 * negocio. `code` es el que el BFF devuelve tal cual; `missing` solo viene al
 * publicar una nota incompleta.
 */
export type Result<T, E extends string> =
  { ok: true; value: T } | { ok: false; code: E; missing?: Record<Locale, string[]> };

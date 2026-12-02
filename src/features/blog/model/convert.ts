import { LOCALE_CODES, type Locale } from '@/i18n/config';

import type { CategoryId } from '../data/categories';
import type { EditorialCopy, PostCopy, RadarCopy } from '../types';
import type { LocalizedText, PostContent } from './schema';

/** Lo que no se traduce y no está en la copia de cada idioma. */
export type PostContentMeta = {
  category: CategoryId;
  cover: string;
  readMinutes: number;
  publishedAt: string | null;
};

/**
 * La copia de un idioma, con la forma que consumen los componentes del blog.
 * Es lo único que el render necesita saber del modelo de la base.
 */
export function toPostCopy(content: PostContent, locale: Locale): PostCopy {
  const pick = (text: LocalizedText) => text[locale];

  const base = {
    kicker: pick(content.kicker),
    title: pick(content.title),
    excerpt: pick(content.excerpt),
    lead: pick(content.lead),
    subscribeTitle: pick(content.subscribeTitle),
    steps: content.steps.map((step) => ({
      title: pick(step.title),
      description: pick(step.description),
    })),
  };

  if (content.template === 'radar') {
    return {
      template: 'radar',
      ...base,
      summary: pick(content.summary),
      items: content.items.map((item) => ({
        area: pick(item.area),
        category: item.category,
        title: pick(item.title),
        description: pick(item.description),
        relevance: item.relevance,
        advice: pick(item.advice),
      })),
    };
  }

  return {
    template: 'editorial',
    ...base,
    summary: content.summary.map(pick),
    body: content.body.map((block) => ({ kind: block.kind, text: pick(block.text) })),
  };
}

/** El mismo valor en los 3 idiomas, o error: la estructura no se traduce. */
function same<T>(values: readonly T[], what: string): T {
  const [first, ...rest] = values;
  if (first === undefined || rest.some((value) => value !== first)) {
    throw new Error(`Los idiomas no coinciden en ${what}.`);
  }
  return first;
}

/** Las listas de los 3 idiomas, recorridas en paralelo. Error si difieren en largo. */
function zipLocales<T>(lists: Record<Locale, readonly T[]>, what: string): Record<Locale, T>[] {
  const length = same(
    LOCALE_CODES.map((locale) => lists[locale].length),
    `la cantidad de ${what}`,
  );

  return Array.from({ length }, (_, index) => {
    const entry = {} as Record<Locale, T>;
    for (const locale of LOCALE_CODES) entry[locale] = lists[locale][index] as T;
    return entry;
  });
}

function join<T>(items: Record<Locale, T>, get: (item: T) => string): LocalizedText {
  return { es: get(items.es), en: get(items.en), pt: get(items.pt) };
}

/**
 * La inversa de `toPostCopy`: junta las copias de los 3 idiomas en un solo
 * contenido. La usa el seed para pasar las notas del fixture a la base.
 *
 * Tira error si los idiomas no comparten la estructura.
 */
export function mergeLocales(copies: Record<Locale, PostCopy>, meta: PostContentMeta): PostContent {
  const template = same(
    LOCALE_CODES.map((locale) => copies[locale].template),
    'la plantilla',
  );

  const base = {
    ...meta,
    kicker: join(copies, (copy) => copy.kicker),
    title: join(copies, (copy) => copy.title),
    excerpt: join(copies, (copy) => copy.excerpt),
    lead: join(copies, (copy) => copy.lead),
    subscribeTitle: join(copies, (copy) => copy.subscribeTitle),
    steps: zipLocales(
      { es: copies.es.steps, en: copies.en.steps, pt: copies.pt.steps },
      'pasos',
    ).map((steps) => ({
      title: join(steps, (step) => step.title),
      description: join(steps, (step) => step.description),
    })),
  };

  if (template === 'radar') {
    const radar = copies as Record<Locale, RadarCopy>;
    return {
      template,
      ...base,
      summary: join(radar, (copy) => copy.summary),
      items: zipLocales(
        { es: radar.es.items, en: radar.en.items, pt: radar.pt.items },
        'novedades',
      ).map((items) => ({
        area: join(items, (item) => item.area),
        category: same(
          LOCALE_CODES.map((locale) => items[locale].category),
          'la categoría',
        ),
        title: join(items, (item) => item.title),
        description: join(items, (item) => item.description),
        relevance: same(
          LOCALE_CODES.map((locale) => items[locale].relevance),
          'la relevancia',
        ),
        advice: join(items, (item) => item.advice),
      })),
    };
  }

  const editorial = copies as Record<Locale, EditorialCopy>;
  return {
    template,
    ...base,
    summary: zipLocales(
      { es: editorial.es.summary, en: editorial.en.summary, pt: editorial.pt.summary },
      'viñetas del resumen',
    ).map((items) => join(items, (item) => item)),
    body: zipLocales(
      { es: editorial.es.body, en: editorial.en.body, pt: editorial.pt.body },
      'bloques del cuerpo',
    ).map((blocks) => ({
      kind: same(
        LOCALE_CODES.map((locale) => blocks[locale].kind),
        'el tipo de bloque',
      ),
      text: join(blocks, (block) => block.text),
    })),
  };
}

import { z } from 'zod';

import { CATEGORY_IDS } from '../data/categories';
import { ARTICLE_BLOCK_KINDS, RELEVANCE_LEVELS } from '../types';

/**
 * Esquemas del contenido de una nota tal como se guarda en la base y se edita
 * en el panel.
 *
 * Los 3 idiomas comparten el esqueleto (bloques, novedades, pasos) y solo se
 * traducen los textos: cada texto es un `{ es, en, pt }`. Así ningún idioma
 * puede quedar con un párrafo menos, ni una novedad con otra relevancia.
 *
 * Hay dos niveles de exigencia sobre la misma forma:
 * - **borrador**: los textos pueden estar vacíos y las listas sin elementos.
 * - **publicación**: todo texto lleno en los 3 idiomas, al menos un elemento
 *   en cada lista y portada.
 */

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function localized<T extends z.ZodTypeAny>(field: T) {
  return z.object({ es: field, en: field, pt: field });
}

function contentSchema<T extends z.ZodTypeAny>(text: T, minItems: number, cover: z.ZodString) {
  const step = z.object({ title: text, description: text });

  const base = {
    category: z.enum(CATEGORY_IDS),
    cover,
    readMinutes: z.number().int().min(1).max(120),
    publishedAt: z.string().regex(ISO_DATE).nullable(),
    kicker: text,
    title: text,
    excerpt: text,
    lead: text,
    subscribeTitle: text,
    steps: z.array(step).min(minItems),
  };

  const editorial = z.object({
    template: z.literal('editorial'),
    ...base,
    summary: z.array(text).min(minItems),
    body: z.array(z.object({ kind: z.enum(ARTICLE_BLOCK_KINDS), text })).min(minItems),
  });

  const radar = z.object({
    template: z.literal('radar'),
    ...base,
    summary: text,
    items: z
      .array(
        z.object({
          area: text,
          category: z.enum(CATEGORY_IDS),
          title: text,
          description: text,
          relevance: z.enum(RELEVANCE_LEVELS),
          advice: text,
        }),
      )
      .min(minItems),
  });

  return z.discriminatedUnion('template', [editorial, radar]);
}

const draftText = localized(z.string());
const publishText = localized(z.string().trim().min(1));

export const draftContentSchema = contentSchema(draftText, 0, z.string());
export const publishContentSchema = contentSchema(publishText, 1, z.string().trim().min(1));

export type LocalizedText = z.infer<typeof draftText>;
export type PostContent = z.infer<typeof draftContentSchema>;
export type EditorialContent = Extract<PostContent, { template: 'editorial' }>;
export type RadarContent = Extract<PostContent, { template: 'radar' }>;
export type PostTemplate = PostContent['template'];

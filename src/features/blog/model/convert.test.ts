import { describe, expect, it } from 'vitest';

import { enPosts } from '@/i18n/dictionaries/posts/en';
import { esPosts } from '@/i18n/dictionaries/posts/es';
import { ptPosts } from '@/i18n/dictionaries/posts/pt';

import { mergeLocales, toPostCopy } from './convert';
import type { EditorialCopy } from '../types';

const SLUGS = ['radar-ia-edicion-14', 'si-depende-de-una-persona'] as const;

const meta = {
  category: 'estandarizacion',
  cover: '/images/blog-cover.png',
  readMinutes: 5,
  publishedAt: '2026-09-22',
} as const;

describe('mergeLocales + toPostCopy', () => {
  it.each(SLUGS)('reconstruye la copia de cada idioma de "%s"', (slug) => {
    const content = mergeLocales({ es: esPosts[slug], en: enPosts[slug], pt: ptPosts[slug] }, meta);

    expect(toPostCopy(content, 'es')).toEqual(esPosts[slug]);
    expect(toPostCopy(content, 'en')).toEqual(enPosts[slug]);
    expect(toPostCopy(content, 'pt')).toEqual(ptPosts[slug]);
  });

  it('guarda los datos que no se traducen', () => {
    const slug = 'si-depende-de-una-persona';
    const content = mergeLocales({ es: esPosts[slug], en: enPosts[slug], pt: ptPosts[slug] }, meta);

    expect(content).toMatchObject(meta);
    expect(content.template).toBe('editorial');
  });

  it('rechaza idiomas con distinta estructura', () => {
    const slug = 'si-depende-de-una-persona';
    const es = esPosts[slug] as EditorialCopy;
    const en = enPosts[slug] as EditorialCopy;
    const shorterEn: EditorialCopy = { ...en, steps: en.steps.slice(1) };

    expect(() => mergeLocales({ es, en: shorterEn, pt: ptPosts[slug] }, meta)).toThrow();
  });
});

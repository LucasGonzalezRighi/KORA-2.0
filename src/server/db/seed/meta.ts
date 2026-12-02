import type { PostContentMeta } from '@/features/blog/model';

/**
 * Lo que no se traduce de las notas que había en el fixture antes del panel.
 * Con el copy de `./posts/*` forman el seed: lo que `db:seed` carga en una
 * base nueva y lo que muestra el blog en local cuando no hay base.
 */
export const SEED_META = {
  'radar-ia-edicion-14': {
    publishedAt: '2026-09-22',
    readMinutes: 5,
    category: 'radar-ia',
    cover: '/images/blog-cover.png',
    featured: false,
  },
  'si-depende-de-una-persona': {
    publishedAt: '2026-09-18',
    readMinutes: 7,
    category: 'estandarizacion',
    cover: '/images/blog/si-depende-de-una-persona.png',
    featured: true,
  },
} as const satisfies Record<string, PostContentMeta & { featured: boolean }>;

export type SeedSlug = keyof typeof SEED_META;

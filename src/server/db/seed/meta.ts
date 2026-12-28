import type { PostContentMeta } from '@/features/blog/model';

/**
 * Lo que no se traduce de las 7 notas del diseño "Blog kora.". Con el copy de
 * `./posts/*` forman el seed: lo que `db:seed` carga en una base (sin tocar
 * las que ya estén) y lo que muestra el blog en local cuando no hay base.
 *
 * Las portadas de las 5 últimas son provisorias: repiten las fotos que ya
 * había. Kora las cambia desde el panel.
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
  'que-digitalizar-primero': {
    publishedAt: '2026-09-11',
    readMinutes: 6,
    category: 'digitalizacion',
    cover: '/images/hero-kora.png',
    featured: false,
  },
  'automatizar-un-desorden': {
    publishedAt: '2026-09-04',
    readMinutes: 5,
    category: 'automatizacion',
    cover: '/images/blog-cover.png',
    featured: false,
  },
  'el-manual-que-nadie-abre': {
    publishedAt: '2026-08-28',
    readMinutes: 8,
    category: 'gestion-del-conocimiento',
    cover: '/images/blog/si-depende-de-una-persona.png',
    featured: false,
  },
  'una-pagina-por-proceso': {
    publishedAt: '2026-08-21',
    readMinutes: 4,
    category: 'estandarizacion',
    cover: '/images/hero-kora.png',
    featured: false,
  },
  'asistentes-de-correo': {
    publishedAt: '2026-08-14',
    readMinutes: 5,
    category: 'radar-ia',
    cover: '/images/blog-cover.png',
    featured: false,
  },
} as const satisfies Record<string, PostContentMeta & { featured: boolean }>;

export type SeedSlug = keyof typeof SEED_META;

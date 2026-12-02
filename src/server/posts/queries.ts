import 'server-only';

import { unstable_cache } from 'next/cache';

import type { BlogPost } from '@/features/blog';
import { toPostCopy } from '@/features/blog/model';
import type { Locale } from '@/i18n/config';

import { getDb } from '../db/client';
import { SEED_POSTS } from '../db/seed/seedPosts';
import { getPostBySlug, listPublished, type PublishedRow } from './repository';
import { resolvePostSource } from './source';

/**
 * Lo que lee el sitio público. Las notas publicadas se cachean con el tag
 * `posts`: las páginas quedan estáticas y el panel las refresca con
 * `revalidateTag(POSTS_CACHE_TAG)` al publicar, despublicar, destacar o borrar.
 */

export const POSTS_CACHE_TAG = 'posts';

let warnedAboutSeed = false;

async function loadPublished(): Promise<PublishedRow[]> {
  const source = resolvePostSource({
    DATABASE_URL: process.env.DATABASE_URL,
    VERCEL: process.env.VERCEL,
  });
  const db = source === 'database' ? getDb() : null;
  if (db) return listPublished(db);

  if (!warnedAboutSeed) {
    console.warn('[blog] Sin DATABASE_URL: se muestran las notas del seed.');
    warnedAboutSeed = true;
  }
  return [...SEED_POSTS].sort((a, b) =>
    (b.content.publishedAt ?? '').localeCompare(a.content.publishedAt ?? ''),
  );
}

const loadPublishedCached = unstable_cache(loadPublished, ['published-posts'], {
  tags: [POSTS_CACHE_TAG],
});

const today = () => new Date().toISOString().slice(0, 10);

function toBlogPost({ slug, featured, content }: PublishedRow, locale: Locale): BlogPost {
  return {
    slug,
    featured,
    // Un borrador que nunca se publicó todavía no tiene fecha: en la vista
    // previa se muestra la de hoy, que es la que va a tomar al publicarse.
    publishedAt: content.publishedAt ?? today(),
    readMinutes: content.readMinutes,
    category: content.category,
    cover: content.cover,
    copy: toPostCopy(content, locale),
  };
}

/** Las notas publicadas, de la más reciente a la más vieja. */
export async function getPublishedPosts(locale: Locale): Promise<readonly BlogPost[]> {
  return (await loadPublishedCached()).map((row) => toBlogPost(row, locale));
}

export async function getPublishedPost(locale: Locale, slug: string): Promise<BlogPost | null> {
  const row = (await loadPublishedCached()).find((post) => post.slug === slug);
  return row ? toBlogPost(row, locale) : null;
}

export async function getPublishedSlugs(): Promise<string[]> {
  return (await loadPublishedCached()).map((post) => post.slug);
}

/** El borrador de una nota, sin caché: solo para la vista previa del panel. */
export async function getDraftPost(locale: Locale, slug: string): Promise<BlogPost | null> {
  const db = getDb();
  const row = db ? await getPostBySlug(db, slug) : null;
  return row
    ? toBlogPost({ slug: row.slug, featured: row.featured, content: row.draft }, locale)
    : null;
}

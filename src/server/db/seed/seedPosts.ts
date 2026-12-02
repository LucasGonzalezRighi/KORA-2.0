import { mergeLocales, type PostContent } from '@/features/blog/model';

import { posts } from '../schema';
import type { Db } from '../types';
import { SEED_META, type SeedSlug } from './meta';
import { enPosts } from './posts/en';
import { esPosts } from './posts/es';
import { ptPosts } from './posts/pt';

export type SeedPost = { slug: SeedSlug; featured: boolean; content: PostContent };

/** Las notas del fixture, ya en el formato de la base. */
export const SEED_POSTS: readonly SeedPost[] = (Object.keys(SEED_META) as SeedSlug[]).map(
  (slug) => {
    const { featured, ...meta } = SEED_META[slug];
    return {
      slug,
      featured,
      content: mergeLocales({ es: esPosts[slug], en: enPosts[slug], pt: ptPosts[slug] }, meta),
    };
  },
);

/**
 * Carga las notas del seed, publicadas. Si un slug ya existe no lo toca: se
 * puede correr más de una vez sin pisar lo que Kora editó.
 *
 * Se corre a mano (`npm run db:seed`), no en el build: si Kora borra una de
 * estas notas, un seed automático la resucitaría.
 */
export async function seedPosts(db: Db): Promise<{ inserted: string[]; skipped: string[] }> {
  const rows = await db
    .insert(posts)
    .values(
      SEED_POSTS.map(({ slug, featured, content }) => ({
        slug,
        featured,
        status: 'published' as const,
        draft: content,
        published: content,
        publishedAt: content.publishedAt,
      })),
    )
    .onConflictDoNothing({ target: posts.slug })
    .returning({ slug: posts.slug });

  const inserted = rows.map((row) => row.slug);
  const skipped = SEED_POSTS.map((post) => post.slug).filter((slug) => !inserted.includes(slug));

  return { inserted, skipped };
}

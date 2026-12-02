import type { BlogPost } from '../types';
import { CATEGORY_IDS, type CategoryId } from './categories';

/**
 * Recortes de la lista de notas publicadas. Las notas vienen de la base
 * (`src/server/posts/queries.ts`), ya ordenadas de la más reciente a la más
 * vieja; acá solo se elige qué mostrar en cada lugar.
 */

/**
 * Las `count` notas más recientes — la vista previa de la home.
 *
 * Provisorio: mientras haya menos notas que lugares, se repiten desde la más
 * reciente para que la grilla no quede con un hueco (pedido de Kora). Apenas
 * haya tantas notas como lugares, la repetición desaparece sola.
 */
export function getPreviewPosts(posts: readonly BlogPost[], count: number): readonly BlogPost[] {
  if (posts.length === 0) return [];

  return Array.from({ length: count }, (_, index) => posts[index % posts.length]).filter(
    (post): post is BlogPost => post !== undefined,
  );
}

/** La nota destacada; si ninguna lo está, la más reciente. */
export function getFeaturedPost(posts: readonly BlogPost[]): BlogPost | undefined {
  return posts.find((post) => post.featured) ?? posts[0];
}

/** Categorías con al menos un artículo, en el orden canónico. */
export function getUsedCategories(posts: readonly BlogPost[]): readonly CategoryId[] {
  const used = new Set<CategoryId>(posts.map((post) => post.category));
  return CATEGORY_IDS.filter((id) => used.has(id));
}

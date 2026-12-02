/**
 * Tipos que el panel comparte con el BFF. Son solo tipos: no traen código
 * del servidor al navegador.
 */
export type { AdminErrorCode } from '@/server/auth/guard';
export type { AdminPostDetail, AdminPostSummary, PostStatusView } from '@/server/posts/repository';

import type { CategoryId } from '@/features/blog/data/categories';
import type { PostContent } from '@/features/blog/model';
import type { Relevance } from '@/features/blog/types';

/** Lo que edita el formulario de una nota. */
export type EditorValues = { slug: string; content: PostContent };

/** Nombres de categorías y relevancias, del diccionario en español del sitio. */
export type EditorVocabulary = {
  categories: Record<CategoryId, string>;
  relevance: Record<Relevance, string>;
};

import 'server-only';

import { revalidateTag } from 'next/cache';

import { coverEnvironment, deleteCovers } from '../blob/covers';
import { coversToDelete, type CoverRefs } from './covers';
import { POSTS_CACHE_TAG } from './queries';
import type { PostRow } from './repository';

/**
 * Lo que dispara una acción del panel además de escribir en la base.
 */

/** Refresca la home, `/blog` y las notas en los 3 idiomas. */
export function refreshSite(): void {
  revalidateTag(POSTS_CACHE_TAG);
}

const coverRefs = (row: PostRow | null): CoverRefs => ({
  draft: row?.draft.cover,
  published: row?.published?.cover,
});

/**
 * Borra de Blob las portadas que la nota dejó de usar con este cambio. Si
 * Blob falla, la acción ya está hecha: se avisa en el log y se sigue (queda un
 * archivo huérfano, no una nota rota).
 */
export async function cleanUpCovers(before: PostRow | null, after: PostRow | null): Promise<void> {
  const urls = coversToDelete(coverRefs(before), coverRefs(after), coverEnvironment());

  try {
    await deleteCovers(urls);
  } catch (error) {
    console.warn('[panel] No se pudieron borrar portadas de Blob:', urls, error);
  }
}

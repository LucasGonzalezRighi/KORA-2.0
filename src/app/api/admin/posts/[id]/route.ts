import { apiError, apiOk, readJson, withAdmin } from '@/server/auth/guard';
import { cleanUpCovers, refreshSite } from '@/server/posts/effects';
import { deletePost, getPostById, saveDraft, toAdminPostDetail } from '@/server/posts/repository';
import { saveRequestSchema } from '@/server/posts/requests';

type Params = { id: string };

/**
 * Guarda el borrador. El sitio no cambia hasta publicar. Si la nota cambió
 * desde que se cargó (otra pestaña, otra persona), 409 y no se toca nada.
 */
export const PUT = withAdmin<Params>(async ({ request, user, db, params }) => {
  const input = await readJson(request, saveRequestSchema);
  if (!input) return apiError('VALIDATION_ERROR');

  const before = await getPostById(db, params.id);
  const result = await saveDraft(db, params.id, input, user.id);
  if (!result.ok) return apiError(result.code);

  await cleanUpCovers(before, result.value);
  return apiOk({ post: toAdminPostDetail(result.value) });
});

/** Borra la nota para siempre, con sus portadas de Blob. */
export const DELETE = withAdmin<Params>(async ({ db, params }) => {
  const deleted = await deletePost(db, params.id);
  if (!deleted) return apiError('NOT_FOUND');

  if (deleted.status === 'published') refreshSite();
  await cleanUpCovers(deleted, null);
  return apiOk();
});

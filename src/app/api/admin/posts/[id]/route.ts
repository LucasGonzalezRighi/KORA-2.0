import { z } from 'zod';

import { draftContentSchema } from '@/features/blog/model';
import { apiError, apiOk, readJson, withAdmin } from '@/server/auth/guard';
import { cleanUpCovers, refreshSite } from '@/server/posts/effects';
import { deletePost, getPostById, saveDraft, toAdminPostDetail } from '@/server/posts/repository';

type Params = { id: string };

const saveSchema = z.object({ slug: z.string(), content: draftContentSchema });

/** Guarda el borrador. El sitio no cambia hasta publicar. */
export const PUT = withAdmin<Params>(async ({ request, user, db, params }) => {
  const input = await readJson(request, saveSchema);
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

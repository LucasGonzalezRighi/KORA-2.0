import { apiError, apiOk, readJson, withAdmin } from '@/server/auth/guard';
import { cleanUpCovers, refreshSite } from '@/server/posts/effects';
import { getPostById, toAdminPostDetail, unpublishPost } from '@/server/posts/repository';
import { versionRequestSchema } from '@/server/posts/requests';

/** Saca la nota del sitio. El borrador queda para volver a publicarla. */
export const POST = withAdmin<{ id: string }>(async ({ request, user, db, params }) => {
  const input = await readJson(request, versionRequestSchema);
  if (!input) return apiError('VALIDATION_ERROR');

  const before = await getPostById(db, params.id);
  const result = await unpublishPost(db, params.id, input.version, user.id);
  if (!result.ok) return apiError(result.code);

  refreshSite();
  // La portada que solo usaba la versión publicada ya no la usa nadie.
  await cleanUpCovers(before, result.value);
  return apiOk({ post: toAdminPostDetail(result.value) });
});

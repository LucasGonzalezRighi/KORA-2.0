import { apiError, apiOk, withAdmin } from '@/server/auth/guard';
import { cleanUpCovers, refreshSite } from '@/server/posts/effects';
import { getPostById, toAdminPostDetail, unpublishPost } from '@/server/posts/repository';

/** Saca la nota del sitio. El borrador queda para volver a publicarla. */
export const POST = withAdmin<{ id: string }>(async ({ user, db, params }) => {
  const before = await getPostById(db, params.id);
  const result = await unpublishPost(db, params.id, user.id);
  if (!result.ok) return apiError(result.code);

  refreshSite();
  // La portada que solo usaba la versión publicada ya no la usa nadie.
  await cleanUpCovers(before, result.value);
  return apiOk({ post: toAdminPostDetail(result.value) });
});

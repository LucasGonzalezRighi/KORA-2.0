import { apiError, apiOk, withAdmin } from '@/server/auth/guard';
import { cleanUpCovers, refreshSite } from '@/server/posts/effects';
import { getPostById, publishPost, toAdminPostDetail } from '@/server/posts/repository';
import { siteToday } from '@/server/posts/today';

/**
 * Publica el borrador (o sus cambios). Si le falta algo en algún idioma no
 * publica y devuelve `missing`, para que el panel marque qué completar.
 */
export const POST = withAdmin<{ id: string }>(async ({ user, db, params }) => {
  const before = await getPostById(db, params.id);
  const result = await publishPost(db, params.id, user.id, siteToday());
  if (!result.ok) {
    return apiError(result.code, result.missing ? { missing: result.missing } : undefined);
  }

  refreshSite();
  await cleanUpCovers(before, result.value);
  return apiOk({ post: toAdminPostDetail(result.value) });
});

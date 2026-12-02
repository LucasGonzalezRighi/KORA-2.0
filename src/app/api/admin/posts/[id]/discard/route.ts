import { apiError, apiOk, withAdmin } from '@/server/auth/guard';
import { cleanUpCovers } from '@/server/posts/effects';
import { discardChanges, getPostById, toAdminPostDetail } from '@/server/posts/repository';

/** Vuelve el borrador a la versión publicada. El sitio no cambia. */
export const POST = withAdmin<{ id: string }>(async ({ user, db, params }) => {
  const before = await getPostById(db, params.id);
  const result = await discardChanges(db, params.id, user.id);
  if (!result.ok) return apiError(result.code);

  await cleanUpCovers(before, result.value);
  return apiOk({ post: toAdminPostDetail(result.value) });
});

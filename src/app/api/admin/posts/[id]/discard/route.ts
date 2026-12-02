import { apiError, apiOk, readJson, withAdmin } from '@/server/auth/guard';
import { cleanUpCovers } from '@/server/posts/effects';
import { discardChanges, getPostById, toAdminPostDetail } from '@/server/posts/repository';
import { versionRequestSchema } from '@/server/posts/requests';

/** Vuelve el borrador a la versión publicada. El sitio no cambia. */
export const POST = withAdmin<{ id: string }>(async ({ request, user, db, params }) => {
  const input = await readJson(request, versionRequestSchema);
  if (!input) return apiError('VALIDATION_ERROR');

  const before = await getPostById(db, params.id);
  const result = await discardChanges(db, params.id, input.version, user.id);
  if (!result.ok) return apiError(result.code);

  await cleanUpCovers(before, result.value);
  return apiOk({ post: toAdminPostDetail(result.value) });
});

import { apiError, apiOk, withAdmin } from '@/server/auth/guard';
import { refreshSite } from '@/server/posts/effects';
import { featurePost } from '@/server/posts/repository';

/** Destaca la nota en la portada del blog y desmarca la anterior. */
export const POST = withAdmin<{ id: string }>(async ({ db, params }) => {
  const result = await featurePost(db, params.id);
  if (!result.ok) return apiError(result.code);

  refreshSite();
  return apiOk();
});

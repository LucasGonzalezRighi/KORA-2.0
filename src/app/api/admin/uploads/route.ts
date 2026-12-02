import { apiError, apiOk, withAdmin } from '@/server/auth/guard';
import { isBlobConfigured, uploadCover } from '@/server/blob/covers';
import { COVER_MAX_BYTES, detectCoverType } from '@/server/blob/image';

/**
 * Sube una portada (campo `file` de un formulario multipart) y devuelve su
 * URL. Todavía no la asigna a ninguna nota: eso pasa al guardar.
 */
export const POST = withAdmin(async ({ request }) => {
  if (!isBlobConfigured()) return apiError('BLOB_NOT_CONFIGURED');

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return apiError('VALIDATION_ERROR');
  }

  const file = form.get('file');
  if (!(file instanceof File)) return apiError('VALIDATION_ERROR');
  if (file.size > COVER_MAX_BYTES) return apiError('FILE_TOO_LARGE');

  const bytes = new Uint8Array(await file.arrayBuffer());
  const type = detectCoverType(bytes);
  if (!type) return apiError('FILE_TYPE');

  return apiOk({ url: await uploadCover(bytes, type) }, 201);
});

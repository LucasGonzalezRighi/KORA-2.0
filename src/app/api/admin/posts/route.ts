import { z } from 'zod';

import { POST_TEMPLATES } from '@/features/blog/model';
import { apiError, apiOk, readJson, withAdmin } from '@/server/auth/guard';
import { createPost } from '@/server/posts/repository';

/** Crea una nota vacía de la plantilla elegida y devuelve su id. */

const createSchema = z.object({ template: z.enum(POST_TEMPLATES) });

export const POST = withAdmin(async ({ request, user, db }) => {
  const input = await readJson(request, createSchema);
  if (!input) return apiError('VALIDATION_ERROR');

  const post = await createPost(db, input.template, user.id);
  return apiOk({ id: post.id }, 201);
});

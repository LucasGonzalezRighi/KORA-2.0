import { z } from 'zod';

import { apiError, apiOk, readJson, withAdmin } from '@/server/auth/guard';
import { changePassword, PASSWORD_MAX_LENGTH } from '@/server/auth/login';

/** Cambio de contraseña. Es lo único que se puede hacer con la temporal. */

const passwordSchema = z.object({
  current: z.string().max(PASSWORD_MAX_LENGTH),
  next: z.string(),
});

export const PUT = withAdmin(
  async ({ request, user, db }) => {
    const input = await readJson(request, passwordSchema);
    if (!input) return apiError('VALIDATION_ERROR');

    const result = await changePassword(db, user.id, input);
    return result.ok ? apiOk() : apiError(result.code);
  },
  { allowPasswordChange: true },
);

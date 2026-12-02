import { z } from 'zod';

import { apiError, apiOk, readJson, withAdmin } from '@/server/auth/guard';
import { changePassword, PASSWORD_MAX_LENGTH } from '@/server/auth/login';
import {
  readSessionSecret,
  SESSION_COOKIE,
  sessionCookieOptions,
  signSession,
} from '@/server/auth/session';

/**
 * Cambio de contraseña. Es lo único que se puede hacer con la temporal.
 * Cierra las demás sesiones de la cuenta y renueva la de quien la cambió.
 */

const passwordSchema = z.object({
  current: z.string().max(PASSWORD_MAX_LENGTH),
  next: z.string(),
});

export const PUT = withAdmin(
  async ({ request, user, db }) => {
    const input = await readJson(request, passwordSchema);
    if (!input) return apiError('VALIDATION_ERROR');

    const secret = readSessionSecret();
    if (!secret) return apiError('SESSION_NOT_CONFIGURED');

    const result = await changePassword(db, user.id, input);
    if (!result.ok) return apiError(result.code);

    const response = apiOk();
    const token = await signSession({ userId: user.id, version: result.value }, secret);
    response.cookies.set(SESSION_COOKIE, token, sessionCookieOptions());
    return response;
  },
  { allowPasswordChange: true },
);

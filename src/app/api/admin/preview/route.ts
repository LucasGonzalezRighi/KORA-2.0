import { draftMode } from 'next/headers';
import { NextResponse } from 'next/server';

import { ROUTES_ADMIN } from '@/constants/routes.admin';
import { ROUTES_APP } from '@/constants/routes.app';
import { isLocale } from '@/i18n/config';
import { getCurrentUser } from '@/server/auth/current-user';
import { apiError } from '@/server/auth/guard';
import { getDb } from '@/server/db/client';
import { getPostById } from '@/server/posts/repository';

/**
 * Activa la vista previa (Draft Mode) y lleva a la nota en el sitio, que con
 * la sesión iniciada muestra el borrador.
 *
 * Es una navegación (se abre en otra pestaña), no un pedido del panel: sin
 * sesión lleva al login en lugar de responder JSON.
 */
export async function GET(request: Request) {
  const db = getDb();
  if (!db) return apiError('DB_NOT_CONFIGURED');

  const goTo = (path: string) => NextResponse.redirect(new URL(path, request.url));

  const user = await getCurrentUser();
  if (!user) return goTo(ROUTES_ADMIN.login);
  if (user.mustChangePassword) return goTo(ROUTES_ADMIN.password);

  const { searchParams } = new URL(request.url);
  const locale = searchParams.get('locale') ?? '';
  if (!isLocale(locale)) return apiError('VALIDATION_ERROR');

  const post = await getPostById(db, searchParams.get('id') ?? '');
  if (!post) return apiError('NOT_FOUND');

  (await draftMode()).enable();
  return goTo(ROUTES_APP.blogPost(locale, post.slug));
}

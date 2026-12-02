import { draftMode } from 'next/headers';
import { NextResponse } from 'next/server';

import { ROUTES_ADMIN } from '@/constants/routes.admin';

/** Apaga la vista previa y vuelve al panel. */
export async function GET(request: Request) {
  (await draftMode()).disable();
  return NextResponse.redirect(new URL(ROUTES_ADMIN.home, request.url));
}

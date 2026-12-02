import 'server-only';

import { del, put } from '@vercel/blob';

import { COVER_CONTENT_TYPES, type CoverType } from './image';

/**
 * Portadas en Vercel Blob. `@vercel/blob` toma el token de
 * `BLOB_READ_WRITE_TOKEN`.
 */

export function isBlobConfigured(): boolean {
  return !!process.env.BLOB_READ_WRITE_TOKEN;
}

/**
 * El entorno de este deploy (`production`, `preview`, o `development` en
 * local). Cada uno sube bajo `blog/<entorno>/` y solo borra lo que está ahí:
 * ver `isOwnedCover`.
 */
export function coverEnvironment(): string {
  return process.env.VERCEL_ENV || 'development';
}

/** Sube una portada ya validada y devuelve su URL pública. */
export async function uploadCover(bytes: Uint8Array, type: CoverType): Promise<string> {
  const pathname = `blog/${coverEnvironment()}/${crypto.randomUUID()}.${type}`;
  const { url } = await put(pathname, Buffer.from(bytes), {
    access: 'public',
    contentType: COVER_CONTENT_TYPES[type],
    addRandomSuffix: false,
  });
  return url;
}

export async function deleteCovers(urls: string[]): Promise<void> {
  if (urls.length > 0) await del(urls);
}

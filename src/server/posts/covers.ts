/** Host de los archivos públicos de Vercel Blob (`<store>.public.blob…`). */
const BLOB_HOST_SUFFIX = '.public.blob.vercel-storage.com';

export type CoverRefs = { draft?: string | null; published?: string | null };

/**
 * ¿Es una portada que este entorno subió y por lo tanto puede borrar?
 *
 * El store de Blob es uno solo para producción, preview y local, y una base de
 * preview puede tener notas copiadas de producción. Por eso cada entorno sube
 * bajo su propio prefijo (`blog/<entorno>/`) y solo borra lo que está ahí.
 * Las imágenes de `/images/` (las de las notas migradas) nunca se borran.
 */
export function isOwnedCover(url: string, env: string): boolean {
  try {
    const { protocol, hostname, pathname } = new URL(url);
    return (
      protocol === 'https:' &&
      hostname.endsWith(BLOB_HOST_SUFFIX) &&
      pathname.startsWith(`/blog/${env}/`)
    );
  } catch {
    return false;
  }
}

/**
 * Las portadas que dejan de usarse con un cambio: las que estaban en alguna de
 * las dos copias de la nota y ya no están en ninguna, filtradas por las que
 * este entorno puede borrar.
 */
export function coversToDelete(before: CoverRefs, after: CoverRefs, env: string): string[] {
  const kept = new Set([after.draft, after.published]);
  const candidates = new Set([before.draft, before.published]);

  return [...candidates].filter(
    (url): url is string => !!url && !kept.has(url) && isOwnedCover(url, env),
  );
}

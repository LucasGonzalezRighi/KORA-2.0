export type PostSource = 'database' | 'seed';

/**
 * De dónde sale el blog público.
 *
 * - Con `DATABASE_URL`: de la base.
 * - En local sin `DATABASE_URL`: de las notas del seed, para que el sitio se
 *   pueda levantar y compilar sin credenciales.
 * - En Vercel sin `DATABASE_URL`: error. Publicar el seed en producción
 *   escondería lo que Kora cargó en el panel.
 */
export function resolvePostSource(env: { DATABASE_URL?: string; VERCEL?: string }): PostSource {
  if (env.DATABASE_URL) return 'database';
  if (env.VERCEL) {
    throw new Error(
      'Falta DATABASE_URL en Vercel: conectá la base de Neon al proyecto (Storage) y volvé a desplegar.',
    );
  }
  return 'seed';
}

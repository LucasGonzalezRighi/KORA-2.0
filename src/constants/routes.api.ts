import type { Locale } from '@/i18n/config';

/**
 * URLs del BFF (Route Handlers en `src/app/api/**`).
 * Es lo único que el navegador tiene permitido llamar.
 */

const ADMIN_API = '/api/admin';
const ADMIN_PREVIEW = `${ADMIN_API}/preview`;

export const ROUTES_API = {
  contact: '/api/contact',
  newsletter: '/api/newsletter',

  /** Panel del blog (`/admin`). Todas piden sesión, menos el login. */
  admin: {
    root: ADMIN_API,
    session: `${ADMIN_API}/session`,
    password: `${ADMIN_API}/password`,
    posts: `${ADMIN_API}/posts`,
    post: (id: string) => `${ADMIN_API}/posts/${id}`,
    publish: (id: string) => `${ADMIN_API}/posts/${id}/publish`,
    unpublish: (id: string) => `${ADMIN_API}/posts/${id}/unpublish`,
    discard: (id: string) => `${ADMIN_API}/posts/${id}/discard`,
    feature: (id: string) => `${ADMIN_API}/posts/${id}/feature`,
    uploads: `${ADMIN_API}/uploads`,
    /** Activa la vista previa y lleva a la nota en el sitio. */
    preview: (id: string, locale: Locale) =>
      `${ADMIN_PREVIEW}?id=${encodeURIComponent(id)}&locale=${locale}`,
    previewBase: ADMIN_PREVIEW,
    previewExit: `${ADMIN_PREVIEW}/exit`,
  },
} as const;

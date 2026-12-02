import type { Locale } from '@/i18n/config';

/**
 * URLs del BFF (Route Handlers en `src/app/api/**`).
 * Es lo único que el navegador tiene permitido llamar.
 */

export const ROUTES_API = {
  contact: '/api/contact',
  newsletter: '/api/newsletter',

  /** Panel del blog (`/admin`). Todas piden sesión, menos el login. */
  admin: {
    session: '/api/admin/session',
    password: '/api/admin/password',
    posts: '/api/admin/posts',
    post: (id: string) => `/api/admin/posts/${id}`,
    publish: (id: string) => `/api/admin/posts/${id}/publish`,
    unpublish: (id: string) => `/api/admin/posts/${id}/unpublish`,
    discard: (id: string) => `/api/admin/posts/${id}/discard`,
    feature: (id: string) => `/api/admin/posts/${id}/feature`,
    uploads: '/api/admin/uploads',
    /** Activa la vista previa y lleva a la nota en el sitio. */
    preview: (id: string, locale: Locale) =>
      `/api/admin/preview?id=${encodeURIComponent(id)}&locale=${locale}`,
    previewExit: '/api/admin/preview/exit',
  },
} as const;

/**
 * URLs del panel de administración del blog. Viven fuera del prefijo de
 * idioma: el panel es interno y está solo en español.
 */
export const ROUTES_ADMIN = {
  home: '/admin',
  login: '/admin/login',
  password: '/admin/cambiar-contrasena',
  post: (id: string) => `/admin/notas/${id}`,
} as const;

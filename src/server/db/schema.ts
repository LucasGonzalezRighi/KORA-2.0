import {
  boolean,
  date,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';

// Import de tipo con ruta relativa: `drizzle-kit` carga este archivo con su
// propio bundler, que no conoce el alias `@/`.
import type { PostContent } from '../../features/blog/model/schema';

/**
 * Tablas del blog y del panel. Las migraciones se generan desde acá con
 * `npm run db:generate` y se versionan en `./migrations`.
 */

export const postStatus = pgEnum('post_status', ['draft', 'published']);

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  /** Siempre en minúsculas: es la clave del login. */
  email: text('email').notNull().unique(),
  name: text('name').notNull(),
  passwordHash: text('password_hash').notNull(),
  /** Las cuentas nacen con una contraseña temporal que hay que cambiar. */
  mustChangePassword: boolean('must_change_password').notNull().default(true),
  /**
   * Va dentro de cada sesión. Cambiar o resetear la contraseña lo incrementa,
   * y eso deja afuera a todas las sesiones abiertas con la anterior.
   */
  sessionVersion: integer('session_version').notNull().default(0),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

/**
 * Cada nota guarda dos copias del contenido: `draft`, lo que se edita en el
 * panel, y `published`, lo que muestra el sitio. "Publicar" copia una en la
 * otra; así una edición a medias nunca llega al sitio.
 */
export const posts = pgTable(
  'posts',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    slug: text('slug').notNull().unique(),
    status: postStatus('status').notNull().default('draft'),
    draft: jsonb('draft').$type<PostContent>().notNull(),
    published: jsonb('published').$type<PostContent>(),
    /** Copia de `published.publishedAt`, para ordenar. Queda al despublicar. */
    publishedAt: date('published_at', { mode: 'string' }),
    /** La nota que encabeza el blog. No es parte del borrador: se aplica en el acto. */
    featured: boolean('featured').notNull().default(false),
    /**
     * Sube con cada escritura del contenido o del estado. El panel manda la
     * que vio, y una escritura sobre otra versión se rechaza: así una pestaña
     * vieja, u otra persona, no pisa lo que se guardó mientras tanto.
     */
    version: integer('version').notNull().default(0),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
    updatedBy: uuid('updated_by').references(() => users.id, { onDelete: 'set null' }),
  },
  (table) => [index('posts_published_idx').on(table.status, table.publishedAt)],
);

/** Intentos de login, para el bloqueo por fuerza bruta. Se purgan a las 24 h. */
export const loginAttempts = pgTable(
  'login_attempts',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    email: text('email').notNull(),
    ip: text('ip'),
    succeeded: boolean('succeeded').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index('login_attempts_email_idx').on(table.email, table.createdAt)],
);

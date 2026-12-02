import { desc, eq, or, and, sql } from 'drizzle-orm';

import type { CategoryId } from '@/features/blog/data/categories';
import {
  draftContentSchema,
  emptyContent,
  missingFields,
  publishContentSchema,
  type PostContent,
  type PostTemplate,
} from '@/features/blog/model';
import type { Locale } from '@/i18n/config';

import { isUuid } from '../db/ids';
import { posts, users } from '../db/schema';
import type { Db } from '../db/types';
import type { Result } from '../result';

/**
 * Operaciones del blog sobre la base. Cada una recibe la base por parámetro:
 * Neon en el sitio, PGlite en las pruebas.
 *
 * Sin transacciones (el driver HTTP de Neon no las tiene): cada escritura es
 * una sola sentencia.
 */

export type PostRow = typeof posts.$inferSelect;

/** El estado como lo ve el panel: una publicada puede tener cambios sin publicar. */
export type PostStatusView = 'draft' | 'published' | 'published-with-changes';

export type { Result };

export type AdminPostSummary = {
  id: string;
  slug: string;
  template: PostTemplate;
  titleEs: string;
  category: CategoryId;
  statusView: PostStatusView;
  publishedAt: string | null;
  updatedAt: Date;
  updatedByName: string | null;
  featured: boolean;
};

/** Lo que el editor necesita de una nota: el borrador y en qué estado está. */
export type AdminPostDetail = {
  id: string;
  slug: string;
  statusView: PostStatusView;
  publishedAt: string | null;
  featured: boolean;
  updatedAt: string;
  draft: PostContent;
};

export type PublishedRow = { slug: string; featured: boolean; content: PostContent };

/** Minúsculas, números y guiones simples: lo que entra en una URL sin escapar. */
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SLUG_MAX_LENGTH = 100;

/**
 * Filtro por id. Los ids llegan de la URL: uno que no es un UUID no existe,
 * y así no llega a Postgres (que tiraría error en lugar de no encontrar nada).
 */
function byId(id: string) {
  return isUuid(id) ? eq(posts.id, id) : sql`false`;
}

const fail = <E extends string>(code: E, missing?: Record<Locale, string[]>) =>
  ({ ok: false, code, ...(missing ? { missing } : {}) }) as const;

/** JSON con las claves ordenadas: jsonb no conserva el orden en que se guardaron. */
function canonicalJson(value: unknown): string {
  return JSON.stringify(value, (_key, inner: unknown) =>
    inner && typeof inner === 'object' && !Array.isArray(inner)
      ? Object.fromEntries(Object.entries(inner).sort(([a], [b]) => a.localeCompare(b)))
      : inner,
  );
}

export function statusView(row: Pick<PostRow, 'status' | 'draft' | 'published'>): PostStatusView {
  if (row.status === 'draft' || !row.published) return 'draft';
  return canonicalJson(row.draft) === canonicalJson(row.published)
    ? 'published'
    : 'published-with-changes';
}

export function toAdminPostDetail(row: PostRow): AdminPostDetail {
  return {
    id: row.id,
    slug: row.slug,
    statusView: statusView(row),
    publishedAt: row.publishedAt,
    featured: row.featured,
    updatedAt: row.updatedAt.toISOString(),
    draft: row.draft,
  };
}

export async function getPostById(db: Db, id: string): Promise<PostRow | null> {
  const [row] = await db.select().from(posts).where(byId(id));
  return row ?? null;
}

export async function getPostBySlug(db: Db, slug: string): Promise<PostRow | null> {
  const [row] = await db.select().from(posts).where(eq(posts.slug, slug));
  return row ?? null;
}

/** Una nota nueva, vacía, con un slug provisorio hasta que tenga título. */
export async function createPost(db: Db, template: PostTemplate, userId: string): Promise<PostRow> {
  const id = crypto.randomUUID();
  const [row] = await db
    .insert(posts)
    .values({
      id,
      slug: `borrador-${id.replace(/-/g, '').slice(0, 8)}`,
      draft: emptyContent(template),
      updatedBy: userId,
    })
    .returning();

  if (!row) throw new Error('No se pudo crear la nota.');
  return row;
}

/** Guarda el borrador. No toca lo publicado ni revalida nada. */
export async function saveDraft(
  db: Db,
  id: string,
  input: { slug: string; content: PostContent },
  userId: string,
): Promise<Result<PostRow, 'NOT_FOUND' | 'SLUG_TAKEN' | 'SLUG_LOCKED' | 'VALIDATION_ERROR'>> {
  const parsed = draftContentSchema.safeParse(input.content);
  const slugIsValid = SLUG_PATTERN.test(input.slug) && input.slug.length <= SLUG_MAX_LENGTH;
  if (!parsed.success || !slugIsValid) return fail('VALIDATION_ERROR');

  const current = await getPostById(db, id);
  if (!current) return fail('NOT_FOUND');

  // Los bloques de una plantilla no sirven para la otra.
  if (input.content.template !== current.draft.template) return fail('VALIDATION_ERROR');

  if (input.slug !== current.slug) {
    // Una nota que alguna vez se publicó ya tiene links compartidos.
    if (current.publishedAt !== null) return fail('SLUG_LOCKED');

    const taken = await getPostBySlug(db, input.slug);
    if (taken) return fail('SLUG_TAKEN');
  }

  const [row] = await db
    .update(posts)
    .set({ slug: input.slug, draft: input.content, updatedAt: new Date(), updatedBy: userId })
    .where(byId(id))
    .returning();

  return row ? { ok: true, value: row } : fail('NOT_FOUND');
}

/**
 * Publica el borrador: lo copia a `published`. Si le falta algo en algún
 * idioma no escribe nada y devuelve qué falta. `today` (YYYY-MM-DD) completa
 * la fecha si la nota no tiene.
 */
export async function publishPost(
  db: Db,
  id: string,
  userId: string,
  today: string,
): Promise<Result<PostRow, 'NOT_FOUND' | 'INCOMPLETE'>> {
  const current = await getPostById(db, id);
  if (!current) return fail('NOT_FOUND');

  const content: PostContent = {
    ...current.draft,
    publishedAt: current.draft.publishedAt ?? today,
  };

  if (!publishContentSchema.safeParse(content).success) {
    return fail('INCOMPLETE', missingFields(content));
  }

  const [row] = await db
    .update(posts)
    .set({
      draft: content,
      published: content,
      publishedAt: content.publishedAt,
      status: 'published',
      updatedAt: new Date(),
      updatedBy: userId,
    })
    .where(byId(id))
    .returning();

  return row ? { ok: true, value: row } : fail('NOT_FOUND');
}

/** Saca la nota del sitio. El borrador queda, y también la fecha. */
export async function unpublishPost(
  db: Db,
  id: string,
  userId: string,
): Promise<Result<PostRow, 'NOT_FOUND'>> {
  const [row] = await db
    .update(posts)
    .set({
      published: null,
      status: 'draft',
      featured: false,
      updatedAt: new Date(),
      updatedBy: userId,
    })
    .where(byId(id))
    .returning();

  return row ? { ok: true, value: row } : fail('NOT_FOUND');
}

/** Vuelve el borrador a la versión publicada. Sin versión publicada, no cambia nada. */
export async function discardChanges(
  db: Db,
  id: string,
  userId: string,
): Promise<Result<PostRow, 'NOT_FOUND'>> {
  const [row] = await db
    .update(posts)
    .set({
      draft: sql`coalesce(${posts.published}, ${posts.draft})`,
      updatedAt: new Date(),
      updatedBy: userId,
    })
    .where(byId(id))
    .returning();

  return row ? { ok: true, value: row } : fail('NOT_FOUND');
}

/** Borra la nota y la devuelve, para limpiar sus portadas. */
export async function deletePost(db: Db, id: string): Promise<PostRow | null> {
  const [row] = await db.delete(posts).where(byId(id)).returning();
  return row ?? null;
}

/**
 * Destaca una nota publicada y desmarca la anterior, en una sola sentencia.
 * Se aplica en el acto: no es parte del borrador.
 */
export async function featurePost(
  db: Db,
  id: string,
): Promise<Result<void, 'NOT_FOUND' | 'NOT_PUBLISHED'>> {
  const current = await getPostById(db, id);
  if (!current) return fail('NOT_FOUND');
  if (current.status !== 'published') return fail('NOT_PUBLISHED');

  await db
    .update(posts)
    .set({ featured: sql`${posts.id} = ${id}` })
    .where(or(eq(posts.featured, true), eq(posts.id, id)));

  return { ok: true, value: undefined };
}

/** Lo que muestra el sitio, de la nota más reciente a la más vieja. */
export async function listPublished(db: Db): Promise<PublishedRow[]> {
  const rows = await db
    .select({ slug: posts.slug, featured: posts.featured, published: posts.published })
    .from(posts)
    .where(and(eq(posts.status, 'published'), sql`${posts.published} is not null`))
    .orderBy(desc(posts.publishedAt), desc(posts.createdAt));

  return rows.flatMap(({ slug, featured, published }) =>
    published ? [{ slug, featured, content: published }] : [],
  );
}

/** La lista del panel: lo último que se tocó, arriba. */
export async function listPostsForAdmin(db: Db): Promise<AdminPostSummary[]> {
  const rows = await db
    .select({ post: posts, updatedByName: users.name })
    .from(posts)
    .leftJoin(users, eq(posts.updatedBy, users.id))
    .orderBy(desc(posts.updatedAt));

  return rows.map(({ post, updatedByName }) => ({
    id: post.id,
    slug: post.slug,
    template: post.draft.template,
    titleEs: post.draft.title.es,
    category: post.draft.category,
    statusView: statusView(post),
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
    updatedByName,
    featured: post.featured,
  }));
}

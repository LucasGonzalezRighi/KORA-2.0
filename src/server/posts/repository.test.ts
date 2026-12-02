import { beforeAll, beforeEach, describe, expect, it } from 'vitest';

import type { PostContent } from '@/features/blog/model';
import { completeEditorial, completeRadar } from '@/features/blog/model/fixtures';

import { createTestDb, createTestUser, resetTestDb } from '../db/testing';
import type { Db } from '../db/types';
import {
  createPost,
  deletePost,
  discardChanges,
  featurePost,
  getPostById,
  listPostsForAdmin,
  listPublished,
  publishPost,
  saveDraft,
  unpublishPost,
} from './repository';

const TODAY = '2026-12-02';

let db: Db;
let userId: string;

beforeAll(async () => {
  db = await createTestDb();
});

beforeEach(async () => {
  await resetTestDb(db);
  userId = await createTestUser(db);
});

/** Crea una nota, la completa con `content` y la publica. */
async function publishedPost(slug: string, content: PostContent = completeEditorial()) {
  const post = await createPost(db, content.template, userId);
  const saved = await saveCurrent(post.id, { slug, content }, userId);
  if (!saved.ok) throw new Error(saved.code);
  const published = await publishCurrent(post.id, userId, TODAY);
  if (!published.ok) throw new Error(published.code);
  return published.value;
}

/**
 * La versión vigente de la nota: las pruebas que no tratan de conflictos
 * operan como el panel con la nota recién cargada.
 */
async function versionOf(id: string) {
  return (await getPostById(db, id))?.version ?? 0;
}

async function saveCurrent(id: string, input: { slug: string; content: PostContent }, by: string) {
  return saveDraft(db, id, { ...input, version: await versionOf(id) }, by);
}

async function publishCurrent(id: string, by: string, today: string) {
  return publishPost(db, id, await versionOf(id), by, today);
}

async function unpublishCurrent(id: string, by: string) {
  return unpublishPost(db, id, await versionOf(id), by);
}

async function discardCurrent(id: string, by: string) {
  return discardChanges(db, id, await versionOf(id), by);
}

async function statusOf(id: string) {
  const summary = (await listPostsForAdmin(db)).find((post) => post.id === id);
  return summary?.statusView;
}

describe('crear y guardar', () => {
  it('una nota nueva es un borrador con slug provisorio', async () => {
    const post = await createPost(db, 'radar', userId);

    expect(post.status).toBe('draft');
    expect(post.slug).toMatch(/^borrador-[a-z0-9]{8}$/);
    expect(post.draft.template).toBe('radar');
    expect(await statusOf(post.id)).toBe('draft');
  });

  it('guardar un borrador incompleto funciona', async () => {
    const post = await createPost(db, 'editorial', userId);
    const result = await saveCurrent(post.id, { slug: 'mi-nota', content: post.draft }, userId);

    expect(result.ok).toBe(true);
    expect((await getPostById(db, post.id))?.slug).toBe('mi-nota');
  });

  it('rechaza un slug con formato inválido', async () => {
    const post = await createPost(db, 'editorial', userId);
    const result = await saveCurrent(post.id, { slug: 'Mi Nota', content: post.draft }, userId);

    expect(result).toMatchObject({ ok: false, code: 'VALIDATION_ERROR' });
  });

  it('rechaza un slug que ya usa otra nota', async () => {
    await publishedPost('repetido');
    const other = await createPost(db, 'editorial', userId);

    const result = await saveCurrent(other.id, { slug: 'repetido', content: other.draft }, userId);

    expect(result).toMatchObject({ ok: false, code: 'SLUG_TAKEN' });
  });

  it('no deja cambiar la plantilla de una nota', async () => {
    const post = await createPost(db, 'editorial', userId);

    const result = await saveCurrent(
      post.id,
      { slug: 'mi-nota', content: completeRadar() },
      userId,
    );

    expect(result).toMatchObject({ ok: false, code: 'VALIDATION_ERROR' });
  });

  it('no deja cambiar el slug de una nota que ya se publicó', async () => {
    const post = await publishedPost('original');

    const result = await saveCurrent(post.id, { slug: 'otro', content: post.draft }, userId);

    expect(result).toMatchObject({ ok: false, code: 'SLUG_LOCKED' });
  });

  it('un id que no es un UUID (viene de la URL) da NOT_FOUND, no un error', async () => {
    expect(await getPostById(db, 'cualquier-cosa')).toBeNull();
    expect(await publishCurrent('cualquier-cosa', userId, TODAY)).toMatchObject({
      ok: false,
      code: 'NOT_FOUND',
    });
    expect(await deletePost(db, 'cualquier-cosa')).toBeNull();
  });

  it('una nota que no existe da NOT_FOUND', async () => {
    const result = await saveCurrent(
      '00000000-0000-0000-0000-000000000000',
      { slug: 'x', content: completeEditorial() },
      userId,
    );

    expect(result).toMatchObject({ ok: false, code: 'NOT_FOUND' });
  });
});

describe('publicar', () => {
  it('no publica una nota con un idioma incompleto y lista lo que falta', async () => {
    const content = completeEditorial();
    content.title = { ...content.title, pt: '' };
    const post = await createPost(db, 'editorial', userId);
    await saveCurrent(post.id, { slug: 'incompleta', content }, userId);

    const result = await publishCurrent(post.id, userId, TODAY);

    expect(result).toMatchObject({ ok: false, code: 'INCOMPLETE' });
    expect(!result.ok && result.missing?.pt).toContain('title');
    expect((await getPostById(db, post.id))?.published).toBeNull();
  });

  it('publica y completa la fecha con la de hoy', async () => {
    const post = await publishedPost('publicada');

    expect(post.status).toBe('published');
    expect(post.published?.publishedAt).toBe(TODAY);
    expect(post.publishedAt).toBe(TODAY);
    expect(await statusOf(post.id)).toBe('published');
  });

  it('respeta la fecha que eligió la persona', async () => {
    const post = await publishedPost('con-fecha', {
      ...completeRadar(),
      publishedAt: '2026-09-01',
    });

    expect(post.publishedAt).toBe('2026-09-01');
  });
});

describe('editar una nota publicada', () => {
  it('guardar no cambia lo que muestra el sitio', async () => {
    const post = await publishedPost('viva', completeEditorial('Vieja'));

    await saveCurrent(
      post.id,
      { slug: 'viva', content: { ...completeEditorial('Nueva'), cover: '/images/otra.png' } },
      userId,
    );

    const [live] = await listPublished(db);
    expect(live?.content.title.es).toBe('Vieja título');
    expect(live?.content.cover).toBe('/images/blog-cover.png');
    expect(await statusOf(post.id)).toBe('published-with-changes');
  });

  it('descartar los cambios vuelve a la versión publicada', async () => {
    const post = await publishedPost('viva', completeEditorial('Vieja'));
    await saveCurrent(post.id, { slug: 'viva', content: completeEditorial('Nueva') }, userId);

    await discardCurrent(post.id, userId);

    expect((await getPostById(db, post.id))?.draft.title.es).toBe('Vieja título');
    expect(await statusOf(post.id)).toBe('published');
  });

  it('publicar los cambios los lleva al sitio', async () => {
    const post = await publishedPost('viva', completeEditorial('Vieja'));
    await saveCurrent(post.id, { slug: 'viva', content: completeEditorial('Nueva') }, userId);

    await publishCurrent(post.id, userId, TODAY);

    const [live] = await listPublished(db);
    expect(live?.content.title.es).toBe('Nueva título');
  });
});

describe('dos pestañas o dos personas sobre la misma nota', () => {
  it('guardar con una versión vieja da CONFLICT y no pisa lo que guardó la otra', async () => {
    const post = await createPost(db, 'editorial', userId);
    const loaded = post.version;

    const other = await saveDraft(
      db,
      post.id,
      { slug: 'la-otra', content: completeEditorial('Otra'), version: loaded },
      userId,
    );
    expect(other.ok).toBe(true);

    const stale = await saveDraft(
      db,
      post.id,
      { slug: 'la-primera', content: post.draft, version: loaded },
      userId,
    );

    expect(stale).toMatchObject({ ok: false, code: 'CONFLICT' });
    expect((await getPostById(db, post.id))?.slug).toBe('la-otra');
  });

  it('publicar con una versión vieja da CONFLICT y no publica', async () => {
    const post = await createPost(db, 'editorial', userId);
    await saveCurrent(post.id, { slug: 'nota', content: completeEditorial('Primera') }, userId);
    const loaded = await versionOf(post.id);
    await saveCurrent(post.id, { slug: 'nota', content: completeEditorial('Segunda') }, userId);

    const result = await publishPost(db, post.id, loaded, userId, TODAY);

    expect(result).toMatchObject({ ok: false, code: 'CONFLICT' });
    expect((await getPostById(db, post.id))?.published).toBeNull();
  });

  it('despublicar y descartar con una versión vieja dan CONFLICT', async () => {
    const post = await publishedPost('viva');
    const loaded = post.version;
    await saveCurrent(post.id, { slug: 'viva', content: completeEditorial('Cambio') }, userId);

    expect(await unpublishPost(db, post.id, loaded, userId)).toMatchObject({ code: 'CONFLICT' });
    expect(await discardChanges(db, post.id, loaded, userId)).toMatchObject({ code: 'CONFLICT' });
    const row = await getPostById(db, post.id);
    expect(row?.status).toBe('published');
    expect(row?.draft.title.es).toBe('Cambio título');
  });

  it('dos notas que toman el mismo slug a la vez: una lo consigue y la otra da SLUG_TAKEN', async () => {
    const first = await createPost(db, 'editorial', userId);
    const second = await createPost(db, 'editorial', userId);

    const results = await Promise.all([
      saveCurrent(first.id, { slug: 'mismo', content: first.draft }, userId),
      saveCurrent(second.id, { slug: 'mismo', content: second.draft }, userId),
    ]);

    expect(results.map((result) => (result.ok ? 'ok' : result.code)).sort()).toEqual([
      'SLUG_TAKEN',
      'ok',
    ]);
  });
});

describe('despublicar, destacar y borrar', () => {
  it('despublicar saca la nota del sitio y conserva el borrador', async () => {
    const post = await publishedPost('se-va');
    await featurePost(db, post.id);

    await unpublishCurrent(post.id, userId);

    const row = await getPostById(db, post.id);
    expect(row).toMatchObject({ status: 'draft', published: null, featured: false });
    expect(row?.draft.title.es).toBe('Texto título');
    expect(await listPublished(db)).toEqual([]);
  });

  it('destacar una nota desmarca a la anterior', async () => {
    const a = await publishedPost('a');
    const b = await publishedPost('b');
    await featurePost(db, a.id);

    await featurePost(db, b.id);

    expect((await getPostById(db, a.id))?.featured).toBe(false);
    expect((await getPostById(db, b.id))?.featured).toBe(true);
  });

  it('no destaca un borrador', async () => {
    const post = await createPost(db, 'editorial', userId);

    expect(await featurePost(db, post.id)).toMatchObject({ ok: false, code: 'NOT_PUBLISHED' });
  });

  it('borrar devuelve la fila borrada', async () => {
    const post = await publishedPost('chau');

    const deleted = await deletePost(db, post.id);

    expect(deleted?.slug).toBe('chau');
    expect(await getPostById(db, post.id)).toBeNull();
  });
});

describe('listPublished', () => {
  it('ordena de la más reciente a la más vieja', async () => {
    await publishedPost('vieja', { ...completeEditorial(), publishedAt: '2026-01-01' });
    await publishedPost('nueva', { ...completeEditorial(), publishedAt: '2026-06-01' });
    await createPost(db, 'radar', userId);

    expect((await listPublished(db)).map((post) => post.slug)).toEqual(['nueva', 'vieja']);
  });
});

describe('listPostsForAdmin', () => {
  it('muestra quién editó por última vez', async () => {
    await createPost(db, 'editorial', userId);

    const [summary] = await listPostsForAdmin(db);

    expect(summary).toMatchObject({ updatedByName: 'Equipo Kora', template: 'editorial' });
  });
});

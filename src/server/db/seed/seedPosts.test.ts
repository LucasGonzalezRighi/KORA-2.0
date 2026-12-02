import { beforeAll, beforeEach, describe, expect, it } from 'vitest';

import { getPostBySlug, listPublished } from '../../posts/repository';
import { createTestDb, resetTestDb } from '../testing';
import type { Db } from '../types';
import { SEED_POSTS, seedPosts } from './seedPosts';

let db: Db;

beforeAll(async () => {
  db = await createTestDb();
});

beforeEach(async () => {
  await resetTestDb(db);
});

describe('seedPosts', () => {
  it('carga las 2 notas actuales, publicadas', async () => {
    const result = await seedPosts(db);

    expect(result.inserted.sort()).toEqual(['radar-ia-edicion-14', 'si-depende-de-una-persona']);
    expect((await listPublished(db)).map((post) => post.slug)).toEqual([
      'radar-ia-edicion-14',
      'si-depende-de-una-persona',
    ]);
  });

  it('es idempotente: la segunda vez no toca nada', async () => {
    await seedPosts(db);

    const second = await seedPosts(db);

    expect(second.inserted).toEqual([]);
    expect(second.skipped.sort()).toEqual(['radar-ia-edicion-14', 'si-depende-de-una-persona']);
  });

  it('conserva la destacada, las fechas y los minutos de lectura del fixture', async () => {
    await seedPosts(db);

    const editorial = await getPostBySlug(db, 'si-depende-de-una-persona');
    const radar = await getPostBySlug(db, 'radar-ia-edicion-14');

    expect(editorial).toMatchObject({ featured: true, publishedAt: '2026-09-18' });
    expect(editorial?.published?.readMinutes).toBe(7);
    expect(radar).toMatchObject({ featured: false, publishedAt: '2026-09-22' });
    expect(radar?.published?.readMinutes).toBe(5);
  });

  it('cada nota del seed se puede publicar tal cual', () => {
    for (const post of SEED_POSTS) expect(post.content.publishedAt).not.toBeNull();
  });
});

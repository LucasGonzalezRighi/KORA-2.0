import { beforeAll, beforeEach, describe, expect, it } from 'vitest';

import { publishContentSchema } from '@/features/blog/model';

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

/** Las 7 notas del diseño, de la más nueva a la más vieja. */
const SLUGS = [
  'radar-ia-edicion-14',
  'si-depende-de-una-persona',
  'que-digitalizar-primero',
  'automatizar-un-desorden',
  'el-manual-que-nadie-abre',
  'una-pagina-por-proceso',
  'asistentes-de-correo',
];

describe('seedPosts', () => {
  it('carga las 7 notas del diseño, publicadas y de la más nueva a la más vieja', async () => {
    const result = await seedPosts(db);

    expect(result.inserted.sort()).toEqual([...SLUGS].sort());
    expect((await listPublished(db)).map((post) => post.slug)).toEqual(SLUGS);
  });

  it('es idempotente: la segunda vez no toca nada', async () => {
    await seedPosts(db);

    const second = await seedPosts(db);

    expect(second.inserted).toEqual([]);
    expect(second.skipped.sort()).toEqual([...SLUGS].sort());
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

  it('cada nota del seed se puede publicar tal cual, en los 3 idiomas', () => {
    for (const post of SEED_POSTS) {
      expect(post.content.publishedAt).not.toBeNull();
      expect(publishContentSchema.safeParse(post.content).success, post.slug).toBe(true);
    }
  });
});

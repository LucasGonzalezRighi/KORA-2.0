import { del, put } from '@vercel/blob';
import { revalidateTag } from 'next/cache';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import type { PostContent } from '@/features/blog/model';
import { completeEditorial } from '@/features/blog/model/fixtures';
import { hashPassword } from '@/server/auth/password';
import { signSession } from '@/server/auth/session';
import { findUserById, updatePassword, upsertUserWithTemporaryPassword } from '@/server/auth/users';
import { createTestDb, resetTestDb } from '@/server/db/testing';
import type { Db } from '@/server/db/types';
import { getPostById } from '@/server/posts/repository';

import * as passwordRoute from './password/route';
import * as previewExitRoute from './preview/exit/route';
import * as previewRoute from './preview/route';
import * as postRoute from './posts/[id]/route';
import * as discardRoute from './posts/[id]/discard/route';
import * as featureRoute from './posts/[id]/feature/route';
import * as publishRoute from './posts/[id]/publish/route';
import * as unpublishRoute from './posts/[id]/unpublish/route';
import * as postsRoute from './posts/route';
import * as sessionRoute from './session/route';
import * as uploadsRoute from './uploads/route';

/**
 * Las rutas del panel de punta a punta, con PGlite en lugar de Neon. Lo que
 * solo existe dentro de Next (cookies del pedido, Draft Mode, la caché) y la
 * subida a Blob se reemplazan por dobles.
 */

const state = vi.hoisted(() => ({
  db: null as unknown,
  cookie: undefined as string | undefined,
  draftMode: false,
}));

vi.mock('@/server/db/client', () => ({ getDb: () => state.db }));

vi.mock('next/headers', () => ({
  cookies: async () => ({
    get: (name: string) =>
      name === 'kora_admin' && state.cookie ? { name, value: state.cookie } : undefined,
  }),
  draftMode: async () => ({
    isEnabled: state.draftMode,
    enable: () => {
      state.draftMode = true;
    },
    disable: () => {
      state.draftMode = false;
    },
  }),
}));

vi.mock('next/cache', () => ({
  revalidateTag: vi.fn(),
  unstable_cache: (fn: unknown) => fn,
}));

vi.mock('@vercel/blob', () => ({
  put: vi.fn(async (pathname: string) => ({
    url: `https://tienda.public.blob.vercel-storage.com/${pathname}`,
  })),
  del: vi.fn(async () => undefined),
}));

const SITE = 'https://kora.test';
const SECRET = 's'.repeat(40);
const PASSWORD = 'temporal-de-prueba';
const BLOB = 'https://tienda.public.blob.vercel-storage.com/blog/development';

let db: Db;

beforeAll(async () => {
  db = await createTestDb();
});

beforeEach(async () => {
  await resetTestDb(db);
  state.db = db;
  state.cookie = undefined;
  state.draftMode = false;
  vi.clearAllMocks();
  vi.stubEnv('SESSION_SECRET', SECRET);
  vi.stubEnv('BLOB_READ_WRITE_TOKEN', 'vercel_blob_rw_prueba');
  vi.stubEnv('VERCEL_ENV', undefined);
});

type RequestOptions = { body?: unknown; origin?: string | null };

function call(method: string, path: string, { body, origin = SITE }: RequestOptions = {}) {
  const headers = new Headers({ 'x-forwarded-host': 'kora.test' });
  if (origin) headers.set('origin', origin);

  let payload: BodyInit | undefined;
  if (body instanceof FormData) {
    payload = body;
  } else if (body !== undefined) {
    headers.set('content-type', 'application/json');
    payload = JSON.stringify(body);
  }

  return new Request(`${SITE}${path}`, { method, headers, body: payload });
}

const route = <P>(params: P) => ({ params: Promise.resolve(params) });
const noParams = route({});

async function createAccount({ temporary = false } = {}) {
  const user = await upsertUserWithTemporaryPassword(
    db,
    'equipo@kora.test',
    'Equipo Kora',
    await hashPassword(PASSWORD),
  );
  if (!temporary) await updatePassword(db, user.id, user.passwordHash);
  return user;
}

async function signIn(options?: { temporary?: boolean }) {
  const created = await createAccount(options);
  const user = await findUserById(db, created.id);
  if (!user) throw new Error('No se creó la cuenta.');
  state.cookie = await signSession({ userId: user.id, version: user.sessionVersion }, SECRET);
  return user;
}

async function createPost(template = 'editorial'): Promise<string> {
  const response = await postsRoute.POST(
    call('POST', '/api/admin/posts', { body: { template } }),
    noParams,
  );
  expect(response.status).toBe(201);
  return ((await response.json()) as { id: string }).id;
}

/** La versión vigente: salvo que la prueba diga otra, se opera como el panel recién cargado. */
async function versionOf(id: string) {
  return (await getPostById(db, id))?.version ?? 0;
}

async function save(id: string, slug: string, content: PostContent, version?: number) {
  const body = { slug, content, version: version ?? (await versionOf(id)) };
  return postRoute.PUT(call('PUT', `/api/admin/posts/${id}`, { body }), route({ id }));
}

async function action(handler: typeof publishRoute.POST, id: string, name: string) {
  const body = { version: await versionOf(id) };
  return handler(call('POST', `/api/admin/posts/${id}/${name}`, { body }), route({ id }));
}

const withCover = (cover: string): PostContent => ({ ...completeEditorial('Nota'), cover });

describe('sesión', () => {
  const login = (password: string, origin?: string) =>
    sessionRoute.POST(
      call('POST', '/api/admin/session', {
        body: { email: 'equipo@kora.test', password },
        origin,
      }),
    );

  it('entra con la contraseña correcta y deja la cookie de sesión', async () => {
    await createAccount({ temporary: true });

    const response = await login(PASSWORD);

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true, mustChangePassword: true });
    const cookie = response.headers.get('set-cookie') ?? '';
    expect(cookie).toMatch(/^kora_admin=[\w-]+\.[\w-]+\.[\w-]+;/);
    expect(cookie).toMatch(/HttpOnly/i);
    expect(cookie).toMatch(/SameSite=lax/i);
  });

  it('la sexta contraseña incorrecta seguida da 429', async () => {
    await createAccount();

    for (let i = 0; i < 5; i++) {
      const response = await login('equivocada');
      expect(response.status).toBe(401);
      expect(await response.json()).toEqual({ ok: false, code: 'INVALID_CREDENTIALS' });
    }

    const sixth = await login(PASSWORD);
    expect(sixth.status).toBe(429);
    expect(await sixth.json()).toEqual({ ok: false, code: 'LOCKED' });
  });

  it('rechaza un login que viene de otro sitio', async () => {
    await createAccount();

    expect((await login(PASSWORD, 'https://evil.com')).status).toBe(403);
  });

  it('un cuerpo sin email da 400', async () => {
    const response = await sessionRoute.POST(
      call('POST', '/api/admin/session', { body: { password: PASSWORD } }),
    );

    expect(response.status).toBe(400);
  });

  it('sin SESSION_SECRET el login avisa que falta configurarlo', async () => {
    vi.stubEnv('SESSION_SECRET', 'corto');
    await createAccount();

    const response = await login(PASSWORD);

    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ ok: false, code: 'SESSION_NOT_CONFIGURED' });
  });

  it('cerrar la sesión borra la cookie', async () => {
    const response = await sessionRoute.DELETE(call('DELETE', '/api/admin/session'));

    expect(response.status).toBe(200);
    expect(response.headers.get('set-cookie')).toMatch(
      /^kora_admin=;.*(Max-Age=0|Expires=Thu, 01 Jan 1970)/i,
    );
  });
});

describe('cambiar o resetear la contraseña', () => {
  const NEXT = 'una-contraseña-nueva';

  /** Crea una nota con la cookie dada: 201 si la sesión vale. */
  async function createWith(cookie: string) {
    state.cookie = cookie;
    const response = await postsRoute.POST(
      call('POST', '/api/admin/posts', { body: { template: 'radar' } }),
      noParams,
    );
    return response.status;
  }

  it('cambiarla deja afuera las otras sesiones y renueva la propia', async () => {
    await signIn();
    const otherComputer = state.cookie ?? '';

    const response = await passwordRoute.PUT(
      call('PUT', '/api/admin/password', { body: { current: PASSWORD, next: NEXT } }),
      noParams,
    );

    expect(response.status).toBe(200);
    const renewed = /^kora_admin=([^;]+);/.exec(response.headers.get('set-cookie') ?? '')?.[1];
    expect(renewed).toBeTruthy();
    expect(await createWith(otherComputer)).toBe(401);
    expect(await createWith(renewed ?? '')).toBe(201);
  });

  it('resetearla con admin:usuario deja afuera la sesión abierta', async () => {
    await signIn();
    const openSession = state.cookie ?? '';

    await upsertUserWithTemporaryPassword(
      db,
      'equipo@kora.test',
      'Equipo Kora',
      await hashPassword('otra-temporal'),
    );

    expect(await createWith(openSession)).toBe(401);
  });
});

describe('guardia', () => {
  const create = (origin?: string) =>
    postsRoute.POST(
      call('POST', '/api/admin/posts', { body: { template: 'radar' }, origin }),
      noParams,
    );

  it('sin sesión, crear una nota da 401', async () => {
    const response = await create();

    expect(response.status).toBe(401);
    expect(await response.json()).toEqual({ ok: false, code: 'UNAUTHORIZED' });
  });

  it('con sesión pero desde otro sitio da 403', async () => {
    await signIn();

    const response = await create('https://evil.com');

    expect(response.status).toBe(403);
    expect(await response.json()).toEqual({ ok: false, code: 'FORBIDDEN_ORIGIN' });
  });

  it('con la contraseña temporal sin cambiar da 403', async () => {
    await signIn({ temporary: true });

    const response = await create();

    expect(response.status).toBe(403);
    expect(await response.json()).toEqual({ ok: false, code: 'PASSWORD_CHANGE_REQUIRED' });
  });

  it('sin base da 503', async () => {
    state.db = null;

    expect((await create()).status).toBe(503);
  });
});

describe('contraseña', () => {
  const change = (current: string, next: string) =>
    passwordRoute.PUT(call('PUT', '/api/admin/password', { body: { current, next } }), noParams);

  it('con la temporal se puede cambiar, y después ya se pueden crear notas', async () => {
    await signIn({ temporary: true });

    const response = await change(PASSWORD, 'una-contraseña-nueva');
    expect(response.status).toBe(200);

    // Como el navegador: la respuesta renueva la cookie de la sesión.
    state.cookie = /^kora_admin=([^;]+);/.exec(response.headers.get('set-cookie') ?? '')?.[1];
    expect(await createPost('radar')).toMatch(/^[0-9a-f-]{36}$/);
  });

  it('con la actual equivocada da 401', async () => {
    await signIn({ temporary: true });

    const response = await change('equivocada', 'una-contraseña-nueva');

    expect(response.status).toBe(401);
    expect(await response.json()).toEqual({ ok: false, code: 'INVALID_CREDENTIALS' });
  });

  it('una nueva demasiado corta da 400', async () => {
    await signIn();

    expect((await change(PASSWORD, 'corta')).status).toBe(400);
  });
});

describe('notas', () => {
  beforeEach(async () => {
    await signIn();
  });

  it('crear con una plantilla que no existe da 400', async () => {
    const response = await postsRoute.POST(
      call('POST', '/api/admin/posts', { body: { template: 'video' } }),
      noParams,
    );

    expect(response.status).toBe(400);
  });

  it('guardar devuelve la nota y no toca el sitio', async () => {
    const id = await createPost();

    const response = await save(id, 'mi-nota', completeEditorial('Nota'));

    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({
      ok: true,
      post: { id, slug: 'mi-nota', statusView: 'draft', featured: false },
    });
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  it('guardar un contenido con otra forma da 400', async () => {
    const id = await createPost();

    const response = await postRoute.PUT(
      call('PUT', `/api/admin/posts/${id}`, { body: { slug: 'mi-nota', content: { title: 1 } } }),
      route({ id }),
    );

    expect(response.status).toBe(400);
  });

  it('guardar con el slug de otra nota da 409', async () => {
    const first = await createPost();
    await save(first, 'repetido', completeEditorial());
    const second = await createPost();

    const response = await save(second, 'repetido', completeEditorial());

    expect(response.status).toBe(409);
    expect(await response.json()).toEqual({ ok: false, code: 'SLUG_TAKEN' });
  });

  it('una nota que no existe da 404', async () => {
    const response = await save('00000000-0000-0000-0000-000000000000', 'x', completeEditorial());

    expect(response.status).toBe(404);
  });

  it('publicar una nota incompleta da 422 y dice qué falta en cada idioma', async () => {
    const id = await createPost();

    const response = await action(publishRoute.POST, id, 'publish');

    expect(response.status).toBe(422);
    const body = (await response.json()) as { code: string; missing: Record<string, string[]> };
    expect(body.code).toBe('INCOMPLETE');
    expect(body.missing.es).toContain('title');
    expect(body.missing.en).toContain('title');
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  it('publicar, despublicar y destacar refrescan el sitio', async () => {
    const id = await createPost();
    await save(id, 'mi-nota', completeEditorial('Nota'));

    const published = await action(publishRoute.POST, id, 'publish');
    expect(published.status).toBe(200);
    expect(await published.json()).toMatchObject({ post: { statusView: 'published' } });

    expect((await action(featureRoute.POST, id, 'feature')).status).toBe(200);
    expect((await getPostById(db, id))?.featured).toBe(true);

    expect((await action(unpublishRoute.POST, id, 'unpublish')).status).toBe(200);
    expect((await getPostById(db, id))?.status).toBe('draft');

    expect(revalidateTag).toHaveBeenCalledTimes(3);
    expect(revalidateTag).toHaveBeenCalledWith('posts');
  });

  it('destacar una nota sin publicar da 409', async () => {
    const id = await createPost();

    const response = await action(featureRoute.POST, id, 'feature');

    expect(response.status).toBe(409);
    expect(await response.json()).toEqual({ ok: false, code: 'NOT_PUBLISHED' });
  });

  it('una portada reemplazada se borra de Blob recién cuando ya no la usa ninguna versión', async () => {
    const id = await createPost();
    await save(id, 'mi-nota', withCover(`${BLOB}/vieja.png`));
    await action(publishRoute.POST, id, 'publish');

    await save(id, 'mi-nota', withCover(`${BLOB}/nueva.png`));
    expect(del).not.toHaveBeenCalled();

    await action(publishRoute.POST, id, 'publish');
    expect(del).toHaveBeenCalledWith([`${BLOB}/vieja.png`]);
  });

  it('descartar cambios vuelve a lo publicado y borra la portada que ya no se usa', async () => {
    const id = await createPost();
    await save(id, 'mi-nota', withCover(`${BLOB}/publicada.png`));
    await action(publishRoute.POST, id, 'publish');
    await save(id, 'mi-nota', withCover(`${BLOB}/borrador.png`));

    const response = await action(discardRoute.POST, id, 'discard');

    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ post: { statusView: 'published' } });
    expect(del).toHaveBeenCalledWith([`${BLOB}/borrador.png`]);
  });

  it('una pestaña vieja no guarda encima: 409, y la portada nueva sigue en Blob', async () => {
    const id = await createPost();
    await save(id, 'mi-nota', withCover(`${BLOB}/primera.png`));
    const loadedInFirstTab = await versionOf(id);

    await save(id, 'mi-nota', withCover(`${BLOB}/segunda.png`)); // la otra pestaña
    vi.mocked(del).mockClear();

    const stale = await save(id, 'mi-nota', withCover(`${BLOB}/primera.png`), loadedInFirstTab);

    expect(stale.status).toBe(409);
    expect(await stale.json()).toEqual({ ok: false, code: 'CONFLICT' });
    expect(del).not.toHaveBeenCalled();
    expect((await getPostById(db, id))?.draft.cover).toBe(`${BLOB}/segunda.png`);
  });

  it('publicar sin decir qué versión se vio da 400', async () => {
    const id = await createPost();

    const response = await publishRoute.POST(
      call('POST', `/api/admin/posts/${id}/publish`),
      route({ id }),
    );

    expect(response.status).toBe(400);
  });

  it('borrar una nota publicada refresca el sitio y borra su portada', async () => {
    const id = await createPost();
    await save(id, 'mi-nota', withCover(`${BLOB}/portada.png`));
    await action(publishRoute.POST, id, 'publish');
    vi.mocked(revalidateTag).mockClear();

    const response = await postRoute.DELETE(
      call('DELETE', `/api/admin/posts/${id}`),
      route({ id }),
    );

    expect(response.status).toBe(200);
    expect(await getPostById(db, id)).toBeNull();
    expect(del).toHaveBeenCalledWith([`${BLOB}/portada.png`]);
    expect(revalidateTag).toHaveBeenCalledWith('posts');
  });

  it('borrar un borrador no toca el sitio, y nunca borra las imágenes de /images/', async () => {
    const id = await createPost();
    await save(id, 'mi-nota', completeEditorial());

    await postRoute.DELETE(call('DELETE', `/api/admin/posts/${id}`), route({ id }));

    expect(revalidateTag).not.toHaveBeenCalled();
    expect(del).not.toHaveBeenCalled();
  });

  it('si Blob falla al borrar, la acción igual sale bien', async () => {
    vi.mocked(del).mockRejectedValueOnce(new Error('Blob caído'));
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const id = await createPost();
    await save(id, 'mi-nota', withCover(`${BLOB}/portada.png`));

    const response = await postRoute.DELETE(
      call('DELETE', `/api/admin/posts/${id}`),
      route({ id }),
    );

    expect(response.status).toBe(200);
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });
});

describe('portadas', () => {
  const PNG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

  function upload(bytes: number[] | Uint8Array, name = 'portada.png', type = 'image/png') {
    const form = new FormData();
    form.set('file', new File([new Uint8Array(bytes)], name, { type }));
    return uploadsRoute.POST(call('POST', '/api/admin/uploads', { body: form }), noParams);
  }

  beforeEach(async () => {
    await signIn();
  });

  it('sube una imagen bajo blog/<entorno>/ y devuelve su URL', async () => {
    const response = await upload([...PNG, 1, 2, 3]);

    expect(response.status).toBe(201);
    const { url } = (await response.json()) as { url: string };
    expect(url).toMatch(
      /^https:\/\/tienda\.public\.blob\.vercel-storage\.com\/blog\/development\/[0-9a-f-]{36}\.png$/,
    );
    expect(put).toHaveBeenCalledWith(
      expect.stringMatching(/^blog\/development\/[0-9a-f-]{36}\.png$/),
      expect.anything(),
      expect.objectContaining({ access: 'public', contentType: 'image/png' }),
    );
  });

  it('en un deploy de preview sube bajo blog/preview/', async () => {
    vi.stubEnv('VERCEL_ENV', 'preview');
    await signIn(); // una sesión de preview: las de otro entorno no valen

    await upload([...PNG, 1]);

    expect(put).toHaveBeenCalledWith(
      expect.stringMatching(/^blog\/preview\//),
      expect.anything(),
      expect.anything(),
    );
  });

  it('rechaza lo que no es jpg, png ni webp, aunque diga .png', async () => {
    const response = await upload([0x47, 0x49, 0x46, 0x38, 0x39, 0x61, 0, 0, 0, 0, 0, 0]);

    expect(response.status).toBe(415);
    expect(put).not.toHaveBeenCalled();
  });

  it('rechaza más de 4 MB', async () => {
    const big = new Uint8Array(4 * 1024 * 1024 + 1);
    big.set(PNG);

    const response = await upload(big);

    expect(response.status).toBe(413);
    expect(put).not.toHaveBeenCalled();
  });

  it('sin archivo da 400', async () => {
    const response = await uploadsRoute.POST(
      call('POST', '/api/admin/uploads', { body: new FormData() }),
      noParams,
    );

    expect(response.status).toBe(400);
  });

  it('sin Blob configurado da 503', async () => {
    vi.stubEnv('BLOB_READ_WRITE_TOKEN', '');

    const response = await upload([...PNG, 1]);

    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ ok: false, code: 'BLOB_NOT_CONFIGURED' });
  });
});

describe('vista previa', () => {
  const preview = (id: string, locale = 'en') =>
    previewRoute.GET(call('GET', `/api/admin/preview?id=${id}&locale=${locale}`, { origin: null }));

  it('activa la vista previa y lleva a la nota en el idioma elegido', async () => {
    await signIn();
    const id = await createPost();
    await save(id, 'mi-nota', completeEditorial());

    const response = await preview(id);

    expect(response.status).toBe(307);
    expect(response.headers.get('location')).toBe(`${SITE}/en/blog/mi-nota`);
    expect(state.draftMode).toBe(true);
  });

  it('sin sesión lleva al login y no activa nada', async () => {
    const response = await preview('00000000-0000-0000-0000-000000000000');

    expect(response.headers.get('location')).toBe(`${SITE}/admin/login`);
    expect(state.draftMode).toBe(false);
  });

  it('un idioma que no existe da 400', async () => {
    await signIn();
    const id = await createPost();

    expect((await preview(id, 'fr')).status).toBe(400);
  });

  it('salir apaga la vista previa y vuelve al panel', async () => {
    state.draftMode = true;

    const response = await previewExitRoute.GET(
      call('GET', '/api/admin/preview/exit', { origin: null }),
    );

    expect(response.headers.get('location')).toBe(`${SITE}/admin`);
    expect(state.draftMode).toBe(false);
  });
});

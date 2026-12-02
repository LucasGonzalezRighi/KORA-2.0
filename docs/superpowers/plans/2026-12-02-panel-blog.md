# Panel del blog — plan de implementación

> **Para quien ejecuta:** sub-skill obligatoria: superpowers:subagent-driven-development o superpowers:executing-plans, tarea por tarea. Los pasos usan casillas (`- [ ]`).

**Objetivo:** que Kora cree, edite, publique y borre notas del blog desde `/admin`, con las notas en Neon y el blog público estático que se revalida al publicar.

**Arquitectura:** el modelo de una nota (`PostContent`, textos `{es,en,pt}` sobre un esqueleto común) vive en `src/features/blog/model/`, sin React. La base (Drizzle + Neon), la sesión y Blob viven en `src/server/`. El panel es Server Components que leen de `src/server/` y mutan por Axios contra `/api/admin/**`. El blog público lee con `unstable_cache` (tag `posts`) y cada acción que cambia el sitio llama a `revalidateTag('posts')`.

**Stack:** Next 15.5 App Router, TypeScript estricto, Drizzle ORM 0.45 + `@neondatabase/serverless` (driver `neon-http`), `jose`, `@vercel/blob`, zod 3, react-hook-form, Vitest + PGlite (Postgres en memoria, solo para tests).

**Spec:** `docs/superpowers/specs/2026-12-01-panel-blog-design.md`

## Restricciones globales

- Todo en español: commits (`agregar|corregir|refactorizar|estilo|documentar|probar|tarea|eliminar(<alcance>): …`), mensajes, comentarios, descripciones de comandos.
- Cero texto visible inline en JSX: el sitio usa los diccionarios por idioma; el panel, `src/i18n/dictionaries/admin.ts` (solo español).
- Cero paths literales: rutas del panel en `src/constants/routes.admin.ts` (`ROUTES_ADMIN`), BFF en `ROUTES_API.admin.*`. **No tocar `src/constants/routes.app.ts`**: la otra sesión tiene cambios sin commitear ahí.
- El navegador solo llama a `/api/**` con `apiClient` (Axios). Sin Server Actions, sin `fetch` suelto.
- Drizzle sobre `neon-http` no tiene `db.transaction()`. Lo atómico se resuelve en una sola sentencia.
- `import 'server-only'` solo en módulos que usa Next (`src/server/posts/queries.ts`, `src/server/auth/current-user.ts`, `src/server/auth/guard.ts`). Nunca en el schema, el cliente de la base, el seed, el hash ni los comandos.
- Límite de portada: 4 MB; tipos `image/jpeg`, `image/png`, `image/webp`. Ruta en Blob: `blog/<entorno>/<uuid>.<ext>`, con `<entorno> = process.env.VERCEL_ENV ?? 'development'`.
- Sesión: cookie `kora_admin`, JWT HS256, 7 días, `httpOnly`, `sameSite: 'lax'`, `secure` en producción. `SESSION_SECRET` de al menos 32 caracteres.
- Bloqueo de login: 5 fallos del mismo email en 15 minutos bloquean ese email 15 minutos. Contraseña nueva: mínimo 10 caracteres.
- Fechas de nota: `YYYY-MM-DD` (el `formatPostDate` actual las parsea en UTC).
- No correr `npm run build` con un `npm run dev` levantado en este worktree.
- Commits solo en la rama `agregar/panel-blog`. Nada de push a `main` sin el OK de Lucas.

## Foco de revisión

1. **Nota a medio traducir que se intenta publicar:** se rechaza con la lista exacta de campos faltantes por idioma, y el sitio no cambia. → test en la Tarea 1 (`publishSchema`) y en la Tarea 2 (`publishPost` devuelve `INCOMPLETE` sin tocar `published`).
2. **Slug repetido o con caracteres raros** (tildes, ñ, signos, espacios dobles): `slugify` da un slug válido, y uno repetido se rechaza con `SLUG_TAKEN` en lugar de un 500. → tests en las Tareas 1 y 2.
3. **Editar una nota publicada y no publicar:** el sitio sigue mostrando la versión anterior, incluida la portada. → test en la Tarea 2 (`listPublished` devuelve el `published` viejo después de `saveDraft`).
4. **Portada reemplazada o nota borrada:** solo se borran archivos de Blob del entorno actual que ninguna de las dos copias usa. Nunca `/images/...` ni archivos de otro entorno. → tests de `coversToDelete` e `isOwnedCover` en la Tarea 2.
5. **Sin `DATABASE_URL` en local:** `npm run dev` y `npm run build` funcionan y muestran las 2 notas del seed. En Vercel, el build falla con un mensaje claro. → test de `resolvePostSource` en la Tarea 5.

---

### Tarea 1: Modelo de contenido de una nota + Vitest

**Archivos:**
- Crear: `vitest.config.ts`, `src/features/blog/model/{index.ts,content.ts,schema.ts,convert.ts,slug.ts,readMinutes.ts,completeness.ts}` y un `*.test.ts` al lado de cada uno.
- Modificar: `package.json` (devDeps `vitest`; script `"test": "vitest run"`).

**Interfaces producidas** (todo exportado desde `@/features/blog/model`, sin React):
- `type LocalizedText = { es: string; en: string; pt: string }`
- `type PostContent = EditorialContent | RadarContent` (forma exacta en la spec §5.2; `publishedAt: string | null`).
- `draftContentSchema` (zod; textos pueden ser `''`) y `publishContentSchema` (todo `LocalizedText` con `trim()` no vacío en los 3 idiomas; `summary`, `body`, `items` y `steps` con al menos 1 elemento; `cover` no vacío).
- `emptyContent(template: PostTemplate): PostContent`: un bloque, un paso o una novedad vacíos para arrancar; `category` `'estandarizacion'`, o `'radar-ia'` para el radar.
- `toPostCopy(content: PostContent, locale: Locale): PostCopy`: usa los tipos actuales de `features/blog/types.ts`.
- `mergeLocales(copies: Record<Locale, PostCopy>, meta: { category, cover, readMinutes, publishedAt }): PostContent`: la inversa, para el seed. Tira error si los 3 no comparten estructura.
- `slugify(text: string): string`
- `estimateReadMinutes(content: PostContent): number`: palabras en español / 200, redondeado hacia arriba, mínimo 1.
- `missingFields(content: PostContent): Record<Locale, string[]>`: paths con punto (`'body.2.text'`) de los textos vacíos por idioma. Además, en `es`, `'cover'` si no hay portada.
- `type PostTemplate = 'editorial' | 'radar'`

- [ ] **Paso 1: tests.**
  - `slugify('Si depende de una persona, ¿no es un proceso?')` → `'si-depende-de-una-persona-no-es-un-proceso'`.
  - `slugify('  Año  Ñandú  ')` → `'ano-nandu'`.
  - `slugify('¡¡!!')` → `''`.
  - `toPostCopy(mergeLocales({ es, en, pt }, meta), 'en')` es igual (`toEqual`) a la copia `en` original de cada una de las 2 notas actuales. Por ahora se leen de `src/i18n/dictionaries/posts/*`.
  - `publishContentSchema.safeParse` con `title.pt = ''` falla con el issue en el path `['title', 'pt']`.
  - `missingFields(emptyContent('radar')).en` contiene `'title'` y `'items.0.title'`.
  - `estimateReadMinutes` de un editorial con 450 palabras en español repartidas en `lead` y `body` → `3`; con todo vacío → `1`. Solo cuenta el español.
  - `mergeLocales` con un `en` que tiene un paso menos tira error.
- [ ] **Paso 2:** `npm test` → falla porque los módulos no existen.
- [ ] **Paso 3: implementar.** Los schemas zod son la fuente de los tipos (`z.infer`). `slugify` usa `normalize('NFD')`, saca los diacríticos, pasa a minúsculas, reemplaza lo no alfanumérico por `-` y recorta los guiones de las puntas.
- [ ] **Paso 4:** `npm test` pasa y `npm run type-check` también.
- [ ] **Paso 5: commit.** `agregar(blog): modelo de contenido de una nota con textos por idioma`

### Tarea 2: Base de datos (schema, migración, repositorio de notas)

**Archivos:**
- Crear:
  - `drizzle.config.ts`: `schema ./src/server/db/schema.ts`, `out ./src/server/db/migrations`, `dialect postgresql`. Carga `.env.local` con `loadEnvConfig` de `@next/env`.
  - `src/server/db/{schema.ts,client.ts,types.ts,testing.ts}` y `src/server/db/migrations/*` (generadas).
  - `src/server/posts/{repository.ts,repository.test.ts,covers.ts,covers.test.ts}`.
- Modificar: `package.json`.
  - deps: `drizzle-orm`, `@neondatabase/serverless`.
  - devDeps: `drizzle-kit`, `@electric-sql/pglite`, `tsx`.
  - script: `"db:generate": "drizzle-kit generate"`.

**Interfaces producidas:**
- Tablas `posts`, `users` y `loginAttempts` como en la spec §5.2, con estas diferencias:
  - `published_at` es de tipo `date`, en modo string.
  - `status` es un `pgEnum('post_status', ['draft','published'])`.
  - `featured` **no** lleva índice único: se garantiza con una sola sentencia.
- `type Db = PgDatabase<PgQueryResultHKT, typeof schema>` (`types.ts`). Si el tipo no acepta Neon y PGlite a la vez, usar un tipo union de los dos.
- `getDb(): Db | null` (`client.ts`): `null` si falta `DATABASE_URL`. Usa `drizzle(neon(url), { schema })` y lo memoiza.
- `createTestDb(): Promise<Db>` (`testing.ts`): PGlite en memoria con las migraciones aplicadas (`drizzle-orm/pglite/migrator`).
- `type PostRow` (inferido) y `type PostStatusView = 'draft' | 'published' | 'published-with-changes'`.
- Repositorio (`repository.ts`; todas reciben `db: Db` como primer parámetro; `userId` es el de `updated_by`):
  - `createPost(db, template, userId): Promise<PostRow>`: slug `borrador-<8 chars del uuid>` hasta que haya título.
  - `getPostById(db, id): Promise<PostRow | null>`
  - `listPostsForAdmin(db): Promise<AdminPostSummary[]>`: `{ id, slug, titleEs, category, statusView, publishedAt, updatedAt, updatedByName, featured }`, ordenado por `updated_at` desc.
  - `saveDraft(db, id, input: { slug: string; content: PostContent }, userId): Promise<Result<PostRow, 'NOT_FOUND' | 'SLUG_TAKEN' | 'SLUG_LOCKED' | 'VALIDATION_ERROR'>>`. Valida con `draftContentSchema`; un cambio de slug en una nota que alguna vez se publicó (`published_at` no nulo) da `SLUG_LOCKED`.
  - `publishPost(db, id, userId, today: string): Promise<Result<PostRow, 'NOT_FOUND' | 'INCOMPLETE'>>`. Con `INCOMPLETE` devuelve `missing: Record<Locale,string[]>` y no escribe nada.
  - `unpublishPost(db, id, userId)` y `discardChanges(db, id, userId)` devuelven `Result<PostRow, 'NOT_FOUND'>`.
  - `deletePost(db, id): Promise<PostRow | null>`: devuelve la fila borrada para limpiar las portadas.
  - `featurePost(db, id): Promise<Result<void, 'NOT_FOUND' | 'NOT_PUBLISHED'>>`: `UPDATE posts SET featured = (id = $1)`.
  - `listPublished(db): Promise<PublishedRow[]>`: `{ slug, featured, content: PostContent }` de `published`, por `published_at` desc.
  - `getPostBySlug(db, slug): Promise<PostRow | null>`
  - `type Result<T, E extends string> = { ok: true; value: T } | { ok: false; code: E; missing?: Record<Locale, string[]> }`
- Portadas (`covers.ts`, puro):
  - `isOwnedCover(url: string, env: string): boolean`: `true` solo si el host termina en `.public.blob.vercel-storage.com` y el path empieza con `/blog/<env>/`.
  - `coversToDelete(before: { draft?: string; published?: string }, after: { draft?: string; published?: string }, env: string): string[]`: las URLs de `before` que no están en `after`, filtradas por `isOwnedCover`.

- [ ] **Paso 1: escribir `schema.ts` y generar la migración.** `npm run db:generate` crea `0000_*.sql`.
- [ ] **Paso 2: tests** (con `createTestDb()`):
  - `saveDraft` sobre una nota publicada no cambia `listPublished` (título y portada viejos).
  - `publishPost` de una nota con `pt` vacío da `INCOMPLETE`, con `missing.pt` no vacío, y `published` sigue `null`.
  - `publishPost` completo deja `statusView = 'published'`, y completa `publishedAt` con `today` si era `null`.
  - Después, un `saveDraft` con otro título da `statusView = 'published-with-changes'`.
  - `discardChanges` la devuelve a `'published'`.
  - `unpublishPost` deja `published = null`, `featured = false` y conserva `draft`.
  - Dos notas con el mismo slug: la segunda da `SLUG_TAKEN`.
  - El slug de una nota publicada no cambia: `SLUG_LOCKED`.
  - `featurePost(b)` con `a` destacada deja solo `b`; sobre un borrador da `NOT_PUBLISHED`.
  - `coversToDelete`:
    - borra `https://x.public.blob.vercel-storage.com/blog/production/a.jpg` al pasar a `b.jpg` con `env='production'`;
    - no la borra si `after.published` la sigue usando;
    - nunca devuelve `/images/blog-cover.png`;
    - con `env='preview'` no devuelve nada de `/blog/production/`.
- [ ] **Paso 3:** `npm test` falla.
- [ ] **Paso 4:** implementar `client.ts`, `types.ts`, `testing.ts`, `repository.ts` y `covers.ts`. `statusView` se calcula comparando `draft` y `published` con un `JSON.stringify` de claves ordenadas, para no depender del orden de las claves que devuelve jsonb.
- [ ] **Paso 5:** `npm test` y `npm run type-check` pasan.
- [ ] **Paso 6: commit.** `agregar(db): esquema de notas y usuarios con repositorio y pruebas`

### Tarea 3: Seed de las 2 notas, migraciones y scripts

**Archivos:**
- Mover: `src/i18n/dictionaries/posts/{es,en,pt}.ts` → `src/server/db/seed/posts/{es,en,pt}.ts`, tipados como `Record<SeedSlug, PostCopy>`.
- Crear:
  - `src/server/db/seed/{meta.ts,seedPosts.ts,seedPosts.test.ts,run.ts}`. `meta.ts` lleva el `POSTS` de hoy, con `featured`.
  - `src/server/db/migrate.ts`, que usa `drizzle-orm/neon-http/migrator`.
  - `src/server/cli/env.ts`: `loadEnvConfig(process.cwd())` e imprime el host de `DATABASE_URL`; corta con código 1 si falta.
- Modificar: `package.json`, con estos scripts:
  - `db:migrate`: `tsx src/server/db/migrate.ts`
  - `db:seed`: `tsx src/server/db/seed/run.ts`
  - `vercel-build`: `npm run db:migrate && next build`

**Interfaces producidas:**
- `SEED_POSTS: readonly { slug: string; featured: boolean; content: PostContent }[]`: lo arma `mergeLocales` con `meta.ts` y los 3 archivos.
- `seedPosts(db: Db): Promise<{ inserted: string[]; skipped: string[] }>`: inserta con `draft = published = content`, `status 'published'` y `published_at = content.publishedAt`. Con `onConflictDoNothing` sobre `slug`.

- [ ] **Paso 1: tests.**
  - `seedPosts` dos veces: la segunda da `inserted: []` y `skipped` con los 2 slugs.
  - `listPublished` devuelve primero `radar-ia-edicion-14` (2026-09-22).
  - `si-depende-de-una-persona` queda `featured`.
  - El `readMinutes` de las notas es 5 y 7.
- [ ] **Paso 2:** falla. **Paso 3:** implementar. **Paso 4:** pasa.
- [ ] **Paso 5:** los imports de `esPosts`/`enPosts`/`ptPosts` en los diccionarios siguen funcionando, ahora desde la nueva ruta. La Tarea 5 los saca. Correr `npm run type-check`.
- [ ] **Paso 6: commit.** `agregar(db): seed de las notas actuales y migraciones en el build de Vercel`

### Tarea 4: Autenticación

**Archivos:**
- Crear:
  - `src/server/auth/password.ts` (+ test).
  - `src/server/auth/session.ts` (+ test): usa `jose`, apto para Edge y sin `server-only`.
  - `src/server/auth/users.ts` (+ test): repositorio de usuarios e intentos.
  - `src/server/auth/origin.ts` (+ test).
  - `src/server/auth/current-user.ts` y `src/server/auth/guard.ts` (`server-only`).
  - `src/server/cli/create-user.ts`.
- Modificar: `package.json`, con la dep `jose` y el script `"admin:usuario": "tsx src/server/cli/create-user.ts"`.

**Interfaces producidas:**
- `hashPassword(plain: string): Promise<string>`: guarda `scrypt$<saltB64>$<hashB64>`, con `N=16384`, `r=8`, `p=1` y una clave de 64 bytes.
- `verifyPassword(plain: string, stored: string): Promise<boolean>`: compara con `timingSafeEqual`.
- `generateTemporaryPassword(): string`: 16 caracteres base64url.
- `SESSION_COOKIE = 'kora_admin'`, `SESSION_MAX_AGE_S = 604800`
- `signSession(userId: string, secret: string): Promise<string>`; `verifySession(token: string | undefined, secret: string): Promise<{ userId: string } | null>`
- `getSessionSecret(): string`: tira error si falta o tiene menos de 32 caracteres.
- `findUserByEmail(db, email)`, `findUserById(db, id)`, `upsertUserWithTemporaryPassword(db, email, name, hash)`, `updatePassword(db, id, hash)` (pone `must_change_password = false`).
- `isLocked(db, email, now: Date): Promise<boolean>`: 5 fallos en los últimos 15 minutos.
- `recordAttempt(db, email, ip, succeeded)`: borra lo de más de 24 horas.
- `isSameOrigin(request: Request): boolean`: compara el host de `Origin` con `x-forwarded-host ?? host`. Sin `Origin`, `false`.
- `getCurrentUser(): Promise<AdminUser | null>`: cookie, JWT y usuario en la base. `type AdminUser = { id; email; name; mustChangePassword }`.
- `requireUser(options?: { allowPasswordChange?: boolean }): Promise<AdminUser>`: para las páginas. Redirige a `ROUTES_ADMIN.login` sin sesión, y a `ROUTES_ADMIN.password` si `mustChangePassword`, salvo que pase `allowPasswordChange`.
- `withAdmin(handler: (ctx: { request: Request; user: AdminUser; db: Db; params }) => Promise<Response>)`: para los Route Handlers. Si falta la base responde 503 `DB_NOT_CONFIGURED`. En los métodos que modifican, sin mismo origen responde 403 `FORBIDDEN_ORIGIN`. Sin sesión, 401 `UNAUTHORIZED`.
- `src/constants/routes.admin.ts`: `ROUTES_ADMIN = { home: '/admin', login: '/admin/login', password: '/admin/cambiar-contrasena', post: (id: string) => `/admin/notas/${id}` }`.

- [ ] **Paso 1: tests.**
  - `verifyPassword` es `true` con la correcta y `false` con otra.
  - Dos hashes de la misma clave son distintos.
  - `verifySession` de un token firmado con otro secreto da `null`; uno vencido (firmado con `exp` en el pasado) también.
  - `isLocked` es `false` con 4 fallos y `true` con 5 dentro de 15 minutos; con 5 fallos de hace 16 minutos, `false`.
  - `isSameOrigin`: `true` con `Origin: https://www.korateam.com.ar` y `host: www.korateam.com.ar`; `false` con `Origin: https://evil.com`; `false` sin `Origin`.
- [ ] **Paso 2:** falla. **Paso 3:** implementar. El comando `create-user` toma `<email> "<Nombre>"`, pasa el email a minúsculas, imprime la contraseña temporal y el host de la base. **Paso 4:** `npm test` y `npm run type-check` pasan.
- [ ] **Paso 5: commit.** `agregar(auth): login con email y contraseña, sesión firmada y bloqueo por intentos`

### Tarea 5: El blog público lee de la base

**Archivos:**
- Crear: `src/server/posts/{queries.ts,source.ts,source.test.ts}` y `src/features/blog/components/PreviewBanner/PreviewBanner.tsx`.
- Modificar:
  - `src/features/blog/{types.ts,data/posts.ts,index.ts,BlogIndex.tsx,BlogArticle.tsx}` y `src/features/blog/components/{FeaturedPost,PostArchive/PostArchive,PostArchive/ArchiveRow}.tsx`.
  - `src/features/home/{Home.tsx,components/BlogSection/BlogSection.tsx}`.
  - `src/app/[locale]/{page.tsx,blog/page.tsx,blog/[slug]/page.tsx}`.
  - `src/i18n/dictionaries/{es,en,pt}.ts`: sacar `posts`, el import y la excepción de `Widen` en `Dictionary`.
  - `src/constants/routes.{api,backend}.ts`: sacar `posts`/`post`.
  - `next.config.mjs`: `remotePatterns` para `*.public.blob.vercel-storage.com`.

**Interfaces producidas:**
- `type BlogPost = { slug: string; publishedAt: string; readMinutes: number; category: CategoryId; cover: string; featured: boolean; copy: PostCopy }`, en `features/blog/types.ts`. Desaparecen `PostsCopy`, `PostSlug`, `PostEntry`, `POSTS` e `isPostSlug`.
- `features/blog/data/posts.ts` queda con funciones puras: `getPreviewPosts(posts, count)`, `getFeaturedPost(posts)` y `getUsedCategories(posts)`, con la misma lógica que hoy.
- `resolvePostSource(env: { DATABASE_URL?: string; VERCEL?: string }): 'database' | 'seed'` (`source.ts`). Tira error si `VERCEL` está y falta `DATABASE_URL`.
- `queries.ts` (`server-only`):
  - `getPublishedPosts(locale: Locale): Promise<readonly BlogPost[]>`: `unstable_cache` sobre `listPublished`, con key `['published-posts']` y `tags: [POSTS_CACHE_TAG]`. Con la fuente `'seed'`, sale de `SEED_POSTS` y avisa con `console.warn` una sola vez.
  - `getPublishedPost(locale, slug): Promise<BlogPost | null>`
  - `getDraftPost(locale, slug): Promise<BlogPost | null>`: sin caché, lee `draft`.
  - `getPublishedSlugs(): Promise<string[]>`
  - `POSTS_CACHE_TAG = 'posts'`
- `[slug]/page.tsx`: `dynamicParams = true`. Si `(await draftMode()).isEnabled`, recién ahí llama a `getCurrentUser()` y, si hay sesión, usa `getDraftPost` y muestra `<PreviewBanner exitHref={ROUTES_API.admin.previewExit} />`. Si no, usa `getPublishedPost` y da `notFound()` si es `null`. `cookies()` solo se toca en la rama de draft mode, para no volver dinámica la página.
- `BlogSection` recibe `posts: readonly BlogPost[]` por props desde `Home`, que las recibe de `app/[locale]/page.tsx`.

- [ ] **Paso 1: tests de `resolvePostSource`.**
  - `{}` → `'seed'`.
  - `{ DATABASE_URL: 'x' }` → `'database'`.
  - `{ VERCEL: '1' }` → tira error con un mensaje que menciona `DATABASE_URL`.
- [ ] **Paso 2:** falla. **Paso 3:** implementar y refactorizar los componentes para que lean `post.copy.*` en lugar de `postsDict[post.slug]`.
- [ ] **Paso 4:** `npm test`, `npm run type-check` y `npm run lint` pasan.
- [ ] **Paso 5:** sin `.env.local`, `npm run build` pasa. Después `npm run start` y, en el navegador, `/es`, `/es/blog`, `/en/blog/radar-ia-edicion-14` y `/pt/blog/si-depende-de-una-persona` se ven igual que en producción. `/es/blog/no-existe` da 404.
- [ ] **Paso 6: commit.** `refactorizar(blog): leer las notas de la base con cache y respaldo del seed`

### Tarea 6: BFF del panel

**Archivos:**
- Crear:
  - `src/app/api/admin/session/route.ts`: `POST` login, `DELETE` logout.
  - `src/app/api/admin/password/route.ts`: `PUT`.
  - `src/app/api/admin/posts/route.ts`: `POST` crear.
  - `src/app/api/admin/posts/[id]/route.ts`: `PUT` guardar, `DELETE` borrar.
  - `src/app/api/admin/posts/[id]/{publish,unpublish,discard,feature}/route.ts`: `POST`.
  - `src/app/api/admin/uploads/route.ts`: `POST` multipart.
  - `src/app/api/admin/preview/route.ts` y `src/app/api/admin/preview/exit/route.ts`: `GET`.
  - `src/server/blob/covers.ts`: `uploadCover(file: File): Promise<string>` y `deleteCovers(urls: string[]): Promise<void>`.
- Modificar: `src/constants/routes.api.ts`, que suma `admin: { session, password, posts, post(id), publish(id), unpublish(id), discard(id), feature(id), uploads, preview(id, locale), previewExit }`. `package.json` suma la dep `@vercel/blob`.

**Contrato:**
- Respuestas: `{ ok: true, ...data }` o `{ ok: false, code, missing? }`, con estos status:

  | Código | Status |
  |---|---|
  | `VALIDATION_ERROR` | 400 |
  | `INVALID_CREDENTIALS`, `UNAUTHORIZED` | 401 |
  | `FORBIDDEN_ORIGIN` | 403 |
  | `NOT_FOUND` | 404 |
  | `SLUG_TAKEN`, `SLUG_LOCKED`, `NOT_PUBLISHED` | 409 |
  | `FILE_TOO_LARGE` | 413 |
  | `FILE_TYPE` | 415 |
  | `INCOMPLETE` | 422 |
  | `LOCKED` | 429 |
  | `DB_NOT_CONFIGURED`, `BLOB_NOT_CONFIGURED` | 503 |

  Sin mensajes en texto: el panel los traduce por código.
- **Login:** se chequea `isLocked` antes de verificar la contraseña. Cada intento se registra. Si sale bien, se setea la cookie con `signSession`. Si el email no existe, se corre igual un `verifyPassword` contra un hash de relleno, para que el tiempo de respuesta no delate qué cuentas existen.
- **Revalidación:** `revalidateTag(POSTS_CACHE_TAG)` después de `publish`, `unpublish`, `feature` y `DELETE` (este último solo si la nota estaba publicada).
- **Limpieza de portadas:** después de `PUT`, `publish`, `discard` y `DELETE`, `deleteCovers(coversToDelete(antes, después, env))`. Una falla al borrar se loguea con `console.warn` y no corta la respuesta.
- **Vista previa:** `preview` verifica la sesión, hace `(await draftMode()).enable()` y redirige a `ROUTES_APP.blogPost(locale, slug)`. `exit` hace `disable()` y redirige a `ROUTES_ADMIN.home`.

- [ ] **Paso 1: implementar todo con `withAdmin`**, salvo el `POST` de login. Los handlers son finos: validan con zod, llaman al repositorio y mapean el `Result` al status.
- [ ] **Paso 2:** `npm run type-check` y `npm run lint` pasan.
- [ ] **Paso 3: prueba manual contra la rama `desarrollo` de Neon,** con `npm run dev` y `curl`:
  - login con una contraseña incorrecta 6 veces: la sexta da 429;
  - `POST /api/admin/posts` sin cookie da 401;
  - con cookie pero `Origin: https://evil.com`, da 403.
- [ ] **Paso 4: commit.** `agregar(api): rutas del panel para notas, portadas, sesion y vista previa`

### Tarea 7: Panel (`/admin`)

**Archivos:**
- Crear:
  - `src/i18n/dictionaries/admin.ts`: `export const adminCopy = { … } as const`, con todo el texto del panel y los mensajes por código de error.
  - `src/app/admin/layout.tsx`: layout raíz con `<html lang="es">`, Satoshi, `globals.css`, `Toaster` y `metadata.robots = { index: false, follow: false }`.
  - `src/app/admin/login/page.tsx`
  - `src/app/admin/(panel)/{layout.tsx,page.tsx,cambiar-contrasena/page.tsx,notas/[id]/page.tsx}`
  - `src/features/admin/`:
    - `index.ts`
    - `services/adminApi.ts`: con `apiClient`.
    - `components/`: `LoginForm`, `ChangePasswordForm`, `PanelHeader`, `PostTable`, `FeatureToggle`, `NewPostButton`.
    - `components/PostEditor/`: `PostEditor`, `MetaFields`, `CoverUpload`, `LocaleTabs`, `LocalizedField`, `EditorialFields`, `RadarFields`, `StepsFields`, `EditorActions`, `ConfirmDialog`.
    - `hooks/useUnsavedChangesGuard.ts`
- Modificar: `src/middleware.ts`. `/admin` y `/admin/*` no se redirigen al idioma. Con `/admin/*` (menos `/admin/login`), si `verifySession` da `null`, redirige a `/admin/login`.

**Comportamiento** (el visual queda a criterio dentro del design system):
- **Lista:** las columnas de la spec §5.4. La ★ (`FeatureToggle`) solo se habilita en notas publicadas. "Nueva nota" pregunta la plantilla, llama a `POST` y navega al editor.
- **Editor:**
  - Es un único `useForm<{ slug: string; content: PostContent }>`, validado con `draftContentSchema`.
  - Las pestañas ES/EN/PT cambian qué idioma muestran los `LocalizedField` (`name={`${path}.${locale}`}`). Cada pestaña lleva un punto según `missingFields(watch('content'))[locale].length`.
  - Las listas usan `useFieldArray`, con agregar, quitar, subir y bajar.
  - Mientras la nota nunca se publicó, el slug se completa con `slugify(title.es)` hasta que alguien lo edite a mano. Después queda de solo lectura.
  - "Minutos de lectura" propone `estimateReadMinutes` hasta que se edita a mano.
- **Acciones:**
  - "Guardar": `PUT`.
  - "Vista previa": guarda y abre `ROUTES_API.admin.preview(id, locale)`. La pestaña se abre de forma sincrónica antes del `await`, para que no la bloquee el navegador.
  - "Publicar" / "Publicar cambios": guarda y después hace el `POST` de publicar. Con `INCOMPLETE`, marca las pestañas y lista los campos que faltan.
  - "Descartar cambios", "Despublicar" y "Borrar" piden confirmación con `ConfirmDialog`.
  - Toasts con `sonner`.
- **Cambios sin guardar:** `useUnsavedChangesGuard(isDirty)` avisa con `beforeunload` y al hacer clic en links internos.
- **Sin base:** si `getDb()` es `null`, el login y el panel muestran `adminCopy.dbMissing` en lugar del formulario.
- **Franja de vista previa:** el texto de `PreviewBanner` sale de `adminCopy.preview`, porque solo la ve el equipo.

- [ ] **Paso 1:** implementar, con `npm run dev` y `.env.local` apuntando a la rama `desarrollo`.
- [ ] **Paso 2: verificar en el navegador del panel lateral** (`preview_start`), contra la rama `desarrollo`, el recorrido completo de la spec §7. Agregar:
  - en mobile (375 px) el editor se puede usar;
  - una nota recién publicada aparece en `/es/blog`, `/en/blog`, `/pt/blog` y en la home.

  Con `npm run dev` no hay caché, así que la revalidación se prueba en el paso 3.
- [ ] **Paso 3:** `npm run build && npm run start` contra `desarrollo`. Publicar una nota desde el panel y confirmar que `/es/blog` la muestra sin rebuild.
- [ ] **Paso 4:** `npm run type-check`, `npm run lint` y `npm test` pasan.
- [ ] **Paso 5: commit.** `agregar(admin): panel para crear, editar, publicar y borrar notas`

### Tarea 8: Documentación, verificación final y preview en Vercel

**Archivos:**
- Modificar:
  - `CLAUDE.md`:
    - §1: posicionamiento, el blog editable.
    - §3: Backend = Route Handlers + Neon/Drizzle, `kora_api` descartado por ahora y por qué. Suma Vitest.
    - §4.1: flujo nuevo.
    - §4.2: `server/`, `features/admin`, `features/blog/model`, `app/admin`, `routes.admin.ts`.
    - §4.5: excepción del diccionario del panel.
    - §6: estado; deuda: portadas huérfanas si se sube y no se guarda, y Hobby no comercial.
    - §8: comandos y variables nuevas.
  - `.env.example`: `DATABASE_URL`, `SESSION_SECRET`, `BLOB_READ_WRITE_TOKEN`, con comentarios.
- Crear: `docs/panel-blog.md`: la guía de puesta en marcha para Lucas (spec §5.10) y cómo crear o resetear usuarios.

- [ ] **Paso 1:** actualizar los documentos.
- [ ] **Paso 2: verificación final.**
  - `npm test`, `npm run type-check` y `npm run lint`.
  - `npm run build` sin `DATABASE_URL`, y otra vez con `DATABASE_URL` de `desarrollo`.
  - Todo tiene que pasar.
- [ ] **Paso 3: commit.** `documentar(claude): panel del blog, base de datos y nuevo flujo de datos`
- [ ] **Paso 4: preview en Vercel.**
  - Con el OK de Lucas: push de `agregar/panel-blog`.
  - En el deploy de preview: login, publicar una nota de prueba, ver que aparece en el blog de ese preview y borrarla.
  - El merge a `main` lo decide Lucas.

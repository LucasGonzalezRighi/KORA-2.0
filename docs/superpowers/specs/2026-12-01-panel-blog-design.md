# Panel de administración del blog — diseño

Fecha: 2026-12-01 · Rama: `agregar/panel-blog` (sale de `main`)

## 1. Para qué

Hoy las notas del blog son código: `src/features/blog/data/posts.ts` (fecha, portada, categoría, minutos de lectura, destacada) más el copy por idioma en `src/i18n/dictionaries/posts/{es,en,pt}.ts`, tipado con `PostsCopy`. Publicar una nota exige un desarrollador y un deploy.

Kora tiene que poder **crear, editar, publicar, despublicar y borrar notas** desde un panel con login, sin tocar código, y que el blog público lo muestre en segundos. El blog sigue siendo estático y rápido.

## 2. Objetivos, no-objetivos y anti-objetivos

**Objetivos**

- Base de datos gratuita compatible con Vercel Hobby donde viven las notas, con sus campos por idioma y su plantilla.
- Panel en `/admin`, con login (email + contraseña, una cuenta por persona), para listar, crear, editar, ver la vista previa, publicar o despublicar y borrar.
- El blog público (`/[locale]/blog`, `/[locale]/blog/[slug]` y las 3 cards de la home) lee de la base y se actualiza al publicar, sin perder el prerender.
- Migrar las 2 notas actuales del fixture a la base.

**No-objetivos (por ahora)**

- Un CMS genérico: no hay editor de texto enriquecido, ni tipos de contenido configurables, ni roles o permisos (todas las cuentas pueden hacer todo).
- Categorías editables: siguen siendo las 5 de `CATEGORY_IDS`, en código, con sus nombres en el diccionario.
- Traducción automática.
- Historial de versiones o deshacer, más allá de la copia en borrador (§5.3).
- Registro abierto o recuperación de contraseña por mail: las cuentas las crea Lucas con un comando.
- Mover contacto y newsletter a la base: siguen como están (`BACKEND_URL`, degradan a 202).

**Anti-objetivos (lo que haría fracasar esto aunque funcione)**

- Que el blog público pase a renderizarse en cada request o se vuelva lento.
- Que algo cargado en el panel rompa el diseño "Blog kora.". Por eso el panel es un formulario por bloques con la forma exacta de cada plantilla, y no texto libre.
- Que un cambio a medio editar aparezca en el sitio.
- Que el navegador hable directo con la base, o que una credencial termine en el bundle del cliente.
- Que la otra sesión (o cualquiera sin credenciales) no pueda levantar el proyecto en local.

## 3. Decisiones de Lucas

| Tema | Decisión |
|---|---|
| Servidor | **Dentro de este proyecto** (Route Handlers de Next). `kora_api` (NestJS) queda descartado por ahora: serían dos repos, dos deploys y un hosting extra para un blog. Queda documentado en CLAUDE.md §3 y §4.1. |
| Base de datos | **Neon** (Postgres), conectada desde el Marketplace de Vercel, plan gratis. Se descartó Supabase porque en el plan gratis pausa el proyecto después de una semana sin actividad, y un blog estático puede pasar una semana sin consultar la base. |
| Login | **Email y contraseña, una cuenta por persona.** Las cuentas se crean con un comando; no hay registro. |
| Imágenes | **Se suben desde el panel a Vercel Blob.** |
| Idiomas | **Los 3 son obligatorios para publicar.** Los borradores pueden quedar incompletos. |
| Editar una nota publicada | **Copia aparte hasta publicar.** El sitio muestra la versión publicada mientras se edita una copia; "Publicar cambios" la reemplaza. |

## 4. Enfoques considerados

1. **Route Handlers + Neon en este repo (elegido).** Un solo deploy, gratis. El BFF ya existe y pasa a tener datos propios.
2. Route Handlers + Supabase. Lo mismo, con el riesgo de la pausa por inactividad.
3. Arrancar `kora_api` (NestJS) + Postgres. Es la arquitectura que preveía CLAUDE.md, pero duplica la infraestructura y necesita hosting aparte (Vercel no es buen lugar para NestJS). Se puede retomar si algún día hay lógica de negocio que lo justifique: la capa de datos queda aislada en `src/server/`, así que mudarla no toca componentes.

## 5. Diseño

### 5.1 Flujo de datos

```
Panel (navegador) → Axios → /api/admin/** (BFF) → src/server/** → Neon
Blog público: prerender / revalidación (servidor) → src/server/posts → Neon
```

- El navegador sigue hablando solo con el BFF: el panel usa Axios contra `/api/admin/**`, sin Server Actions, para respetar §4.1.
- Las páginas públicas son Server Components. Al prerenderizar leen la capa de datos (`src/server/`) directamente, sin pasar por HTTP: el navegador nunca interviene. Llamar al propio `/api` desde un Server Component durante el build no funciona (no hay servidor levantado) y además sería un salto de red inútil.
- Los módulos de `src/server/` que usa Next (consultas del blog, sesión, repositorio del panel) llevan `import 'server-only'`: si un componente cliente los importa, el build falla. **No** lo llevan el cliente de la base, el schema, las migraciones, el seed ni el hash de contraseñas. Esos los cargan también los comandos (`tsx`, `drizzle-kit`), y `server-only` tira error fuera de Next.
- `ROUTES_BACKEND.posts` y `ROUTES_BACKEND.post` se borran. `ROUTES_API.posts` y `ROUTES_API.post` también, porque el blog público no los usa. Las rutas nuevas del panel van en `ROUTES_API.admin.*`.

### 5.2 Base de datos (Neon + Drizzle)

- ORM: **Drizzle** (`drizzle-orm` + `drizzle-kit`) con el driver `@neondatabase/serverless`. Es liviano, no trae un motor binario (arranca rápido en serverless) y tipa las consultas.
- Migraciones en SQL generadas por `drizzle-kit`, versionadas en `src/server/db/migrations/`. Se aplican con `npm run db:migrate`.
- Variables: `DATABASE_URL` (la crea la integración de Neon en Vercel; en local va en `.env.local`).

- **Sin transacciones interactivas:** Drizzle sobre `neon-http` no soporta `db.transaction()`. Lo que tenga que ser atómico se resuelve con una sola sentencia SQL o con `db.batch()`, que sí es transaccional.

**Tablas**

`posts`
| columna | tipo | notas |
|---|---|---|
| `id` | uuid pk | |
| `slug` | text único | se genera del título en español; editable solo mientras la nota nunca se publicó |
| `status` | `draft` \| `published` | |
| `draft` | jsonb | `PostContent` completo: lo que se edita en el panel |
| `published` | jsonb, null | `PostContent` vigente en el sitio; `null` si nunca se publicó o se despublicó |
| `published_at` | timestamptz, null | copia de `published.publishedAt`, para ordenar e indexar; se escribe al publicar |
| `featured` | boolean | **no** forma parte del borrador (ver §5.3). Índice único parcial `WHERE featured` como red de seguridad |
| `created_at`, `updated_at` | timestamptz | |
| `updated_by` | uuid → `users` | quién tocó la nota por última vez (se muestra en la lista) |

`PostContent` (jsonb, validado con zod al entrar y al salir de la base). **Los 3 idiomas comparten el esqueleto de la nota** y solo se traducen los textos. Cada texto es un `LocalizedText = { es, en, pt }`:
```
{
  template: 'editorial' | 'radar',
  category: CategoryId,
  cover: string,              // URL de Vercel Blob o path local (/images/...) para las migradas
  readMinutes: number,        // se calcula del texto en español (~200 palabras/min); editable
  publishedAt: string | null, // fecha ISO que muestra el sitio; si está vacía al publicar, se usa la de hoy
  kicker, title, excerpt, lead, subscribeTitle: LocalizedText,
  steps: { title: LocalizedText, description: LocalizedText }[],
  // editorial
  summary: LocalizedText[],
  body: { kind: 'paragraph' | 'heading' | 'quote', text: LocalizedText }[],
  // radar
  summary: LocalizedText,
  items: { area, title, description, advice: LocalizedText,
           category: CategoryId, relevance: Relevance }[],
}
```
(Unión discriminada por `template`, como hoy `PostCopy`.)

- Agregar, quitar o mover un bloque, una viñeta, una novedad o un paso afecta a los 3 idiomas a la vez. La categoría y la relevancia de cada novedad del radar se eligen una sola vez. Así es imposible que el inglés tenga un párrafo menos o que una novedad sea "now" en un idioma y "later" en otro.
- El render no cambia: `toPostCopy(content, locale)` arma el `PostCopy` de un idioma con los tipos actuales de `features/blog/types.ts`. El editor y la base trabajan con `PostContent`.
- Borrador: esquema "parcial" (los textos pueden estar vacíos). Publicación: esquema completo, con todos los `LocalizedText` no vacíos en los 3 idiomas y al menos un elemento en cada lista.

Que la plantilla, la categoría, la portada y la fecha vivan dentro del contenido (y no en columnas editables) es deliberado: cambiarlas en una nota publicada también queda en borrador hasta "Publicar cambios".

`users`: `id`, `email` (único, en minúsculas), `name`, `password_hash`, `must_change_password` (bool), `created_at`.

`login_attempts`: `id`, `email`, `ip`, `succeeded`, `created_at`. Se usa para el bloqueo (§5.5) y se limpia lo de más de 24 h.

### 5.3 Estados de una nota

| Estado | `status` | `published` | Qué ve el panel | Botones |
|---|---|---|---|---|
| Borrador | draft | null | "Borrador" | Guardar · Vista previa · Publicar · Borrar |
| Publicada, al día | published | = draft | "Publicada" | Guardar · Vista previa · Despublicar · Borrar |
| Publicada con cambios | published | ≠ draft | "Publicada · cambios sin publicar" | Guardar · Vista previa · Publicar cambios · Descartar cambios · Despublicar · Borrar |

- **Guardar** escribe solo `draft` (valida el esquema parcial).
- **Publicar / Publicar cambios** valida `draft` con el esquema completo. Si falla, el panel marca qué pestaña y qué campo faltan y no publica. Si pasa: completa `draft.publishedAt` con la fecha de hoy si estaba vacía, `published = draft`, `published_at = publishedAt`, `status = published`, y revalida.
- **Despublicar**: `published = null`, `status = draft`, `featured = false` (el `draft` se conserva, con su fecha) y revalida.
- **Destacar**: no es parte del borrador porque es una decisión sobre la portada del blog, no sobre la nota. Es una acción inmediata (una estrella en la lista de notas), disponible solo para notas publicadas: `UPDATE posts SET featured = (id = $1)` en una sola sentencia, y revalida. Si ninguna está destacada, el sitio destaca la más reciente, como hoy.
- **Descartar cambios**: `draft = published`.
- **Borrar**: confirmación ("Esta nota se borra para siempre"), borra la fila y la portada en Blob si es de Blob (las de `/images/` no se tocan), y revalida.
- El panel avisa antes de salir con cambios sin guardar (`beforeunload` y los links internos).

### 5.4 Panel (`/admin`)

Vive fuera de `[locale]`: `src/app/admin/` es otro layout raíz (`<html lang="es">`), con Satoshi y los tokens del design system, sin el nav ni el fondo del sitio. Se ve "sencillo y prolijo": fondo claro, una columna, los componentes atómicos existentes (`Button`, campos) donde sirvan. Lleva `robots: noindex` y el middleware lo excluye de la redirección de idioma.

```
/admin/login               email + contraseña
/admin/cambiar-contrasena  obligatoria si must_change_password
/admin                     lista de notas: ★ · título (es) · categoría · estado · fecha · última edición
                           [+ Nueva nota]                                        [Cerrar sesión]
                           (★ = destacar; solo en notas publicadas)
/admin/notas/nueva         elige plantilla (editorial / radar) → crea el borrador y va al editor
/admin/notas/[id]          editor
```

**Editor**
```
┌ Datos de la nota ───────────────────────────────────────────────┐
│ Plantilla (fija una vez creada) · Categoría · Slug · Fecha       │
│ Portada [subir imagen] (vista en miniatura)                      │
│ Minutos de lectura (calculado, editable)                         │
├ ES ● | EN ○ | PT ○   (● completa, ○ incompleta) ────────────────┤
│ La pestaña elige en qué idioma se escriben los textos; la        │
│ estructura (bloques, novedades, pasos) es la misma en las 3.     │
│ Volanta · Título · Bajada corta (listas) · Bajada larga          │
│ Editorial: Resumen (viñetas +/−) · Cuerpo (bloques párrafo /     │
│            subtítulo / cita, agregar, quitar, subir, bajar)      │
│ Radar:     Resumen (párrafo) · Novedades (área, categoría,       │
│            título, descripción, relevancia, consejo; +/−/orden)  │
│ Pasos "Qué hacer con esto" (título + descripción; +/−/orden)     │
│ Titular de la suscripción                                        │
└ [Guardar] [Vista previa ▾ es/en/pt] [Publicar…] [Borrar]  ───────┘
```
- La plantilla no se cambia después de crear la nota: los bloques de una no sirven para la otra.
- Formularios con `react-hook-form` + `zod` (ya están en el stack); toasts con `sonner`.
- El slug se autogenera desde el título en español (minúsculas, sin tildes, guiones) mientras la nota nunca se publicó. Si choca con otro, el BFF responde 409 y el panel lo muestra en el campo.
- El texto del panel va en un diccionario propio, solo en español: `src/i18n/dictionaries/admin.ts`. Es una herramienta interna. Queda fuera del tipo `Dictionary` (que exige es/en/pt), y CLAUDE.md lo anota como excepción deliberada.

**Vista previa**: usa el Draft Mode de Next. "Vista previa" guarda, llama a `/api/admin/preview?id=…&locale=…` (que verifica la sesión, activa `draftMode()` y redirige a `/{locale}/blog/{slug}`) y la abre en otra pestaña. Con Draft Mode activo y sesión válida, la página de la nota lee el `draft` sin caché y muestra una franja "Vista previa — borrador" con un link para salir (`/api/admin/preview/salir`). Así la vista previa es el sitio real: nav, tipografías y fondo incluidos. Una nota que nunca se publicó también se puede previsualizar.

### 5.5 Login y seguridad

- Contraseñas con `scrypt` de `node:crypto` (sal por usuario, comparación con `timingSafeEqual`). Sin dependencias.
- Sesión: JWT firmado (HS256, `jose`) en una cookie `kora_admin` con `httpOnly`, `secure` en producción, `sameSite=lax`, `path=/` y 7 días de vida. Lleva el id del usuario. Variable `SESSION_SECRET` (al menos 32 caracteres; sin ella el panel no arranca y lo dice).
- El middleware (Edge) verifica la firma para `/admin/**` (salvo `/admin/login`): sin sesión redirige al login, y en `/api/admin/**` responde 401. Cada Route Handler además confirma que el usuario sigue existiendo en la base, así que borrar una cuenta la deja afuera en el acto.
- CSRF: cookie `sameSite=lax` más chequeo de `Origin` en los métodos que modifican (POST, PUT, PATCH, DELETE). El panel manda JSON (Axios), y las subidas `multipart` también pasan por el chequeo de `Origin`.
- Bloqueo: 5 intentos fallidos para un mismo email en 15 minutos bloquean ese email 15 minutos. El mensaje de error es siempre el mismo ("Email o contraseña incorrectos") para no revelar qué cuentas existen.
- Cambio de contraseña desde el panel (pide la actual, mínimo 10 caracteres).
- Comando `npm run admin:usuario -- <email> "<Nombre>"`: crea la cuenta (o resetea la contraseña si ya existe), imprime una contraseña temporal aleatoria y marca `must_change_password`. Se corre en local contra la base de producción (con su `DATABASE_URL`).

### 5.6 Portadas (Vercel Blob)

- `POST /api/admin/uploads` (multipart): verifica la sesión, acepta jpg, png y webp de hasta **4 MB** (el límite de cuerpo de una función en Vercel es 4,5 MB), sube con `@vercel/blob` `put()` a `blog/<entorno>/<uuid>.<ext>` con acceso público y devuelve la URL. `<entorno>` es `VERCEL_ENV` (`production`, `preview`) o `development` en local.
- **Cada entorno borra solo lo suyo.** El store de Blob es uno para todos los entornos, y una base de preview o de desarrollo puede tener notas copiadas de producción. Por eso solo se borran archivos bajo el prefijo `blog/<entorno actual>/`. Así, borrar una nota en el preview nunca borra una portada que producción sigue usando.
- Variable `BLOB_READ_WRITE_TOKEN` (la crea la integración de Blob en Vercel).
- `next.config.mjs` agrega `images.remotePatterns` para `*.public.blob.vercel-storage.com`, así `next/image` las optimiza como a las locales.
- Reemplazar la portada no borra la anterior en el acto, porque la versión publicada puede seguir usándola. Se borra al publicar, si ninguna de las dos copias la usa, y al borrar la nota.

### 5.7 Blog público y revalidación

- `src/server/posts/` expone para el sitio:
  - `getPublishedPosts()`: lista de `published`, ordenada por `published_at` desc.
  - `getPublishedPost(slug)`.
  - `getDraftPost(slug)`: solo para la vista previa.

  Las dos primeras van envueltas en `unstable_cache` con el tag `posts`.
- Los componentes ya no leen `dict.posts[slug]`: reciben la nota resuelta para su idioma (`{ slug, publishedAt, readMinutes, category, cover, featured, copy: PostCopy }`). Cambian `BlogIndex`, `BlogArticle`, `FeaturedPost`, `PostArchive`/`ArchiveRow` y `BlogSection` de la home, que pasa a recibir las notas por props desde `Home` (hoy las lee de un fixture en un componente cliente).
- `[slug]/page.tsx`: `generateStaticParams` sale de la base, y `dynamicParams = true`, para que una nota publicada después del build se renderice en el primer pedido y quede cacheada. Un slug que no existe o no está publicado da `notFound()`.
- Cada cambio que afecta al sitio (publicar, publicar cambios, despublicar, borrar una nota publicada, destacar) llama a `revalidateTag('posts')`. Eso refresca la home, `/blog` y las notas en los 3 idiomas. "Guardar" un borrador no revalida nada.
- `getPreviewPosts` (repetir notas mientras haya menos de 3) se mantiene, aplicado a la lista de la base.
- `getUsedCategories` también, sobre la lista publicada.
- Se borran `dict.posts`, el campo `posts` de `Dictionary` y la excepción de `Widen`. Los archivos `src/i18n/dictionaries/posts/*` se mudan a `src/server/db/seed/posts.ts`: son la fuente de la migración y del respaldo local.

**Sin base en local**: si falta `DATABASE_URL` y no estamos en Vercel (`!process.env.VERCEL`), `src/server/posts` devuelve las 2 notas del seed con un `console.warn`. Así `npm run dev` y `npm run build` funcionan sin credenciales, para la otra sesión y para cualquiera que clone el repo. En Vercel, si falta `DATABASE_URL`, el build falla con un mensaje claro. El panel sin base muestra "Falta configurar la base de datos".

### 5.8 Migración de las 2 notas

`npm run db:seed` inserta `radar-ia-edicion-14` y `si-depende-de-una-persona` convertidas a `PostContent` (los textos de `posts/{es,en,pt}.ts` se juntan en `LocalizedText`), con `draft = published`, `status = published`, sus fechas, la destacada y sus portadas locales (`/images/...`). Es idempotente: si el slug ya existe, no lo toca. Se corre **a mano, una vez por base**. No va en el build: si Kora borra una de esas notas, un seed automático la resucitaría.

### 5.9 Entornos

| Entorno | Base | Blob | Para qué |
|---|---|---|---|
| Producción (`main`) | rama principal de Neon | store único, prefijo `blog/production/` | el sitio real |
| Preview (otras ramas en Vercel) | rama de Neon por preview (opción de la integración) | prefijo `blog/preview/` | probar sin tocar producción |
| Local | rama `desarrollo` de Neon (copia de producción) | prefijo `blog/development/` | desarrollar y probar |
| Local sin `DATABASE_URL` | — (notas del seed) | — | trabajar en el resto del sitio |

- Las pruebas de §7 se hacen **contra la rama `desarrollo`**, nunca contra producción. `revalidateTag` en local no toca la caché de producción, pero una nota de prueba publicada en la base de producción aparecería en el próximo deploy.
- Las migraciones corren solas en Vercel: el script `vercel-build` (que Vercel usa en lugar de `build` si existe) ejecuta `db:migrate && next build`, así producción y cada preview quedan con el esquema al día. En local, `npm run build` sigue siendo solo `next build`.
- Los comandos (`db:migrate`, `db:seed`, `admin:usuario`) usan la `DATABASE_URL` del entorno en el que se corren. Para apuntar a producción hay que pasarla a propósito (`.env.production.local` o la variable en la línea de comando), y el comando muestra el host de la base antes de escribir.

### 5.10 Puesta en marcha en Vercel (la hace Lucas, guiado)

1. Vercel → proyecto → Storage → Neon (Marketplace) → crear base gratis y conectarla al proyecto (crea `DATABASE_URL`), con las ramas por preview activadas.
2. En la consola de Neon, crear la rama `desarrollo` y copiar su `DATABASE_URL` a `.env.local`.
3. Storage → Blob → crear store y conectarlo (crea `BLOB_READ_WRITE_TOKEN`; va también en `.env.local`).
4. Settings → Environment Variables → `SESSION_SECRET` (un valor aleatorio largo; otro distinto en `.env.local`).
5. Contra producción, una vez: `db:migrate`, `db:seed` y `admin:usuario` por cada persona. Contra `desarrollo`, lo mismo.
6. Push de la rama `agregar/panel-blog` para probar en el deploy de preview. A `main`, solo con el OK de Lucas.

### 5.11 Decisiones tomadas en la revisión (a criterio de Claude, Lucas puede corregirlas)

- Destacar es una acción inmediata, fuera del borrador. La fecha sí va en el borrador.
- Los 3 idiomas comparten el esqueleto de la nota (`LocalizedText` por campo).
- Bases separadas por entorno (rama `desarrollo` en Neon para local) y portadas con prefijo por entorno.
- Migraciones automáticas en el build de Vercel; seed manual.

> Aparte, no lo cambia el panel: según la política de uso de Vercel, el plan Hobby es para uso personal no comercial. El sitio de Kora ya vive ahí hoy. Si Vercel lo objetara, el plan Pro resuelve sin tocar código.

## 6. Lo que queda a criterio de quien lo construye

- Cómo se parte el panel en componentes (`src/features/admin/`) y el detalle visual dentro del design system.
- Los mensajes exactos de error y éxito.
- Si la lista de notas pagina: no hace falta mientras haya pocas notas.
- Cómo calcular los minutos de lectura, siempre que la persona pueda pisar el valor.

## 7. Cómo se verifica

- `npm run type-check`, `npm run lint` y `npm run build` pasan, con y sin `DATABASE_URL`.
- En local, contra Neon: login, bloqueo después de 5 intentos, crear una nota editorial y una radar, guardar incompleta, ver que no se puede publicar sin los 3 idiomas, completar y publicar, ver que aparece en `/es/blog`, `/en/blog`, `/pt/blog` y en la home, editar la publicada y ver que el sitio no cambia hasta "Publicar cambios", vista previa, despublicar, borrar (y que la portada desaparece de Blob).
- Lo mismo en el deploy de preview de Vercel.
- CLAUDE.md actualizado: §3 (backend), §4.1 (flujo), §4.2 (estructura: `src/server/`, `features/admin`, `app/admin`), §6 (estado y deuda) y §8 (variables y comandos nuevos).

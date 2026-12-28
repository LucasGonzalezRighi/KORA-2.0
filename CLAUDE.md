# CLAUDE.md — Kora 2.0

Guía para Claude Code (claude.ai/code) al trabajar en este repositorio.

---

## 1. Qué es esto

**Kora 2.0** es el sitio institucional de **Kora Advisory**, reescrito desde cero sobre el diseño aprobado en Figma. Es un proyecto **separado** de `kora_App_Web` (el sitio anterior, que además tenía plataforma de cursos).

Diferencias de posicionamiento respecto de `kora_App_Web`:

| | `kora_App_Web` | **`kora2.0`** |
|---|---|---|
| Foco | Consultoría **+** plataforma de cursos (catálogo, player, pagos) | Consultoría, landing única |
| Nav | Capacitaciones, Consultoría, Software, Nosotras, Contacto | Inicio, Soluciones, Nosotras, Blog, Contacto |
| Estructura | Multi-página con auth y checkout | Landing + Blog, más un panel interno para el blog |
| Pagos | MercadoPago + Stripe | **Ninguno** — el funnel es el formulario de contacto |

El blog es **editable por Kora**: las notas viven en una base de datos y se cargan desde un panel propio en `/admin` (login con email y contraseña, solo en español). No hay cuentas de visitantes: el panel es la única parte con login.

Las capacitaciones no desaparecen: pasan a ser **una de las tres unidades de negocio**, no una plataforma aparte. En el sitio se llaman **Consultoría / Soluciones digitales / Implementación**; los slugs siguen siendo `consultoria`, `automatizaciones` y `capacitaciones` (son identificadores, no se renombran).

---

## 2. Fuente de diseño

Archivo de Figma **`uJrCta0yOl50LIkAGaW5LQ`** ("Kora. Copy" — reemplaza al original `SGHzsJS717mdR0z1P5MKEF`, que tenía los mismos nodos), página **Webiste** (`1:692`). Dos frames:

- **`TIPO 2`** (`1:1306`, 1440×7983) — la home original.
- **`TIPO 3`** (`251:54`, 1440×5958) — la página **Nosotras** (`/nosotras`).
- **`TIPO 5`** (`495:116`, 1440×8596) — **la home vigente**. Solo está en el archivo original `SGHzsJS717mdR0z1P5MKEF` (que es al que tiene acceso la cuenta del MCP). Define el hero, el orden de secciones, el bloque centrado de "¿Por qué Kora?", el título "Kora en 4 pasos" y la sección "Una forma más simple de trabajar". Ojo: el hero (`image 69`), el método (`image 66`) y esa sección (`image 67`) son **capturas pegadas**, no capas; los tamaños y colores se midieron sobre el render 1:1 del frame. El hero de `TIPO 5` ya no está en el sitio: lo reemplazó un hero propio de pantalla completa (ver §6).

Se accede vía el MCP oficial de Figma (plan Starter: tiene **límite de llamadas**; agotado, hay que esperar). Nodos de referencia:

| Sección | Nodo |
|---|---|
| Navbar | `173:89` |
| Hero (texto) | `173:92` |
| Hero (imagen) | `1:1311` |
| Cards de valor | `197:53` (card individual: `126:269`) |
| Unidades de negocio | `194:316` |
| Banner del método | `63:1098` |
| Blog | `197:55` |
| Newsletter | `196:512` |
| FAQs | `196:476` |
| Contacto | `197:51` |
| Fondo — formas difuminadas | `251:68` Colores · `251:74` Colores hero · `433:352` glows margenes · `273:433` banda |
| Nosotras — hero | `420:194` |
| Nosotras — cards de proceso | `431:349` |
| Nosotras — recorrido (textos + gráfico) | `427:293` · `427:294` · `431:346` |
| Nosotras — fundadoras | `433:351` |
| Nosotras — valores | `433:350` |

**Fondo:** en Figma no es un gradiente sino **formas con blur** (blobs, elipses y rectángulos, durazno y azul acero) sembradas por el lienzo. Se portan literalmente en `components/atoms/Atmosphere/` — geometría en `shapes.ts`, colores en `tokens.color.atmosphere`, blur en `tokens.textures.atmosphereBlur` — y se repiten por toda la página, en la home y en Nosotras por igual. Excepción: en la home no van las formas del hero (`HERO_SHAPES`), porque su hero trae su propio fondo y adentro del arco tiene que verse blanco (se ocultan por CSS con `:has(.hero-horizon)`).

**Regla:** el diseño es la fuente de **copys, paleta y comportamiento**. La estructura del código la define este documento, no el árbol de capas de Figma.

---

## 3. Stack

| Capa | Tecnología |
|---|---|
| Framework | **Next.js 15** (App Router) |
| Lenguaje | **TypeScript** estricto (`strict` + `noUncheckedIndexedAccess`) |
| Estilos | **Tailwind CSS** alimentado por el design system |
| HTTP | **Axios** — nunca `fetch` suelto en componentes |
| Estado global | **React Context** (todavía no hace falta ninguno) |
| Animaciones | **GSAP** + `@gsap/react` |
| Iconos | **lucide-react** |
| Formularios | **react-hook-form** + **zod** |
| Toasts | **sonner** |
| Backend | **Route Handlers de este mismo proyecto** (`src/app/api/**` + `src/server/**`) |
| Base de datos | **Neon** (Postgres) con **Drizzle ORM** sobre `neon-http`; las migraciones, por WebSocket (`neon-serverless`) |
| Archivos | **Vercel Blob** (portadas del blog) |
| Sesión del panel | JWT firmado con **jose** en una cookie `httpOnly`; contraseñas con `scrypt` de `node:crypto` |
| Pruebas | **Vitest**; la base se prueba en memoria con **PGlite** |

Decisiones explícitas: App Router (no Pages), Axios (no fetch), Context (no Redux/Zustand/Tanstack Query), GSAP (no Framer Motion).

**Sin NestJS (`kora_api`), por ahora** (decisión de Lucas, 2026-12). El plan original era un backend NestJS en un repo aparte. Se descartó cuando apareció el primer dato propio, las notas del blog: eran dos repos, dos deploys y un hosting aparte (Vercel no es buen lugar para NestJS) para un blog. Los Route Handlers ya eran el BFF; ahora también tienen datos propios. Se puede retomar si algún día hay lógica de negocio que lo justifique: la capa de datos está aislada en `src/server/`, así que mudarla no toca componentes. El contacto y el newsletter no cambiaron: siguen esperando `BACKEND_URL` y responden 202 sin él (ver §6).

**Neon y no Supabase:** el plan gratis de Supabase pausa el proyecto después de una semana sin actividad, y un blog estático puede pasar una semana sin consultar la base.

---

## 4. Arquitectura

### 4.1 Flujo de datos (regla dura)

```
Panel (navegador) → Axios → Route Handlers en /app/api/** (BFF) → src/server/** → Neon
Páginas públicas (Server Components, al prerenderizar o revalidar) → src/server/posts → Neon
```

- El navegador **nunca** habla con la base ni con Blob: siempre pasa por el BFF. El panel usa Axios contra `/api/admin/**`, **sin Server Actions**.
- Las páginas públicas leen `src/server/posts` directamente, sin HTTP: durante el build no hay servidor al que llamar, y sería un salto de red inútil.
- `src/server/**` solo se importa desde Route Handlers, Server Components y los comandos de `npm run`. Los módulos que usa Next llevan `import 'server-only'`: si un componente cliente los importa, el build falla. **No** lo llevan el cliente de la base, el schema, las migraciones, el seed ni el hash de contraseñas, porque también los cargan `tsx` y `drizzle-kit`, y `server-only` tira error fuera de Next.
- `src/constants/routes.backend.ts` (contacto y newsletter) solo puede importarse desde `src/app/api/**`; si aparece en un componente, es un bug.

### 4.2 Estructura

```
src/
├── app/
│   ├── [locale]/         # una rama por idioma: layout + page
│   ├── admin/            # panel del blog: otro layout raíz (<html lang="es">), sin nav ni fondo del sitio
│   ├── api/              # BFF — fuera del prefijo de idioma
│   │   ├── contact/, newsletter/
│   │   └── admin/        # sesión, contraseña, notas (CRUD, publicar, despublicar, descartar, destacar), subidas, vista previa
│   └── globals.css
├── components/           # UI reutilizable (Atomic Design)
│   ├── atoms/            # Button, Container, Section, Eyebrow, Overline, SquareMark, Logo, UnderlineField, RevealText, Tag, LivingGradient, WhatsAppButton
│   ├── molecules/        # SectionHeading, FaqItem, BulletItem
│   └── organisms/        # Nav/, ValueCard, BlogCard, BusinessUnitBlock, FaqAccordion, NewsletterPanel, ErrorBoundary
├── constants/            # routes.app, routes.api, routes.admin, routes.backend, navigation, site
├── design-system/        # tokens + preset de Tailwind + theme.css
├── features/             # lógica por dominio
│   ├── home/             # la landing: secciones + data estructural
│   ├── blog/             # portada del blog, artículo (editorial / radar), recortes de la lista de notas
│   │   └── model/        # PostContent (la nota en los 3 idiomas), esquemas zod, conversión a PostCopy, slug, minutos de lectura
│   ├── admin/            # el panel: formularios, editor por plantilla, cliente Axios del BFF (adminApi)
│   └── contact/          # formulario, schema zod, service
├── hooks/                # useNewsletterSignup (lo comparten los tres formularios de newsletter)
│   └── animations/       # sistema GSAP: reveal, texto, parallax, secuencia
├── i18n/                 # config de idiomas + diccionarios (admin.ts: el del panel, solo español)
├── lib/                  # cliente Axios, seo (URL pública + metadatos por página)
├── server/               # solo servidor (ver §4.1)
│   ├── db/               # cliente de Neon, schema de Drizzle, migraciones SQL, seed de las 7 notas del diseño
│   ├── posts/            # consultas del blog público (con caché) y repositorio del panel
│   ├── auth/             # contraseñas, sesión, login con bloqueo, guardas de los Route Handlers
│   ├── blob/             # subida y borrado de portadas en Vercel Blob
│   └── cli/              # comandos de npm run (crear usuarios)
├── middleware.ts         # redirige al idioma correspondiente; protege /admin y /api/admin
└── utils/                # cn()
```

**Regla de import entre features:** solo a través del `index.ts` del feature.

El organism `Nav/` está partido en piezas: `Nav.tsx` (orquesta), `NavDropdown`, `LocaleSwitcher`, `MobileMenu`, `useNav` (todo el estado) y `Nav.styles.ts` (la clase compartida de los links).

### 4.3 Presentacionales vs. lógica

Los componentes de `src/components/` son presentacionales: reciben props y renderizan. La lógica (estado, llamadas al BFF) vive en los features o en hooks (`useNav`, `useScrollReveal`, `useNewsletterSignup`).

### 4.4 Animaciones — GSAP

GSAP es la **única** librería de animación. Todo vive en `src/hooks/animations/` y se consume por hooks o por atributos, nunca inline en el JSX.

| Pieza | Qué hace | Cómo se usa |
|---|---|---|
| `useScrollReveal` | Revela hijos escalonados al entrar (play-once) | `ref` en el contenedor + clase `kora-reveal` en los hijos |
| `useTextReveal` / `<RevealText>` | Titular línea por línea desde detrás de una máscara | `<RevealText as="h2">` |
| `useParallax` | Capas a distinta velocidad, atadas al scroll | `data-parallax="subtle\|medium\|strong"`, opcional `data-parallax-zoom` |
| `useStickySequence` | Pasos que se cruzan con la sección fija | `ref` en el contenedor + `data-sequence-step` en cada paso |
| `useLivingGradient` | Fondo animado del hero (WebGL, ruido simplex), sobre el ticker de GSAP | `<LivingGradient>` |
| `useFlipCard` | Card que se da vuelta: con el cursor, con el foco del teclado adentro o, en touch, con un toque | `ref` en la card + `flipPart('inner' \| 'sheen' \| 'item')` en sus piezas |

Reglas que sostienen esto:

- **`gsap.matchMedia()` para todo.** Es lo que implementa "mobile reducido" y `prefers-reduced-motion`: GSAP crea y revierte solo mientras la condición se cumple. Nada de leer `window.innerWidth` a mano.
- **Los plugins se registran en `hooks/animations/gsap.ts`**, no en cada archivo. Importar GSAP desde ahí.
- **SplitText espera a `document.fonts.ready`.** Satoshi viene de un CDN; partir líneas con la fuente de fallback da cortes en lugares equivocados. `autoSplit: true` además re-parte al cambiar el ancho, lo cual importa porque el mismo titular tiene largos distintos en es/en/pt.
- **El "pin" es CSS `sticky`, no `ScrollTrigger.pin`.** `pin` inyecta un `pin-spacer` que reescribe el layout y pelea con los anchors. `sticky` no toca el DOM.
- **Texto sobre el fold usa `immediate`.** El reveal arranca con las líneas ocultas detrás de la máscara: atar el `h1` del hero a un ScrollTrigger significa que cualquier falla del trigger lo deja invisible.
- **Los valores viven en `tokens/motion.ts`** (duraciones, easings, staggers, `parallaxDepth`, `heroZoom`). Ninguna duración ni distancia hardcodeada en un hook.
- **`heroZoom` tiene que dar más margen que el desplazamiento de su capa**, o se ve el borde de la imagen. Está documentado en el token.
- **"Una sola vez" es `...PLAY_ONCE`, nunca `once: true`.** `once` mata el trigger al pasar su final, y con la página ya scrolleada (cambio de idioma, entrar a `/es#soluciones`) eso pasa en medio del `refresh()` de otro trigger: GSAP lee `.end` de `undefined` y la página se cae. `PLAY_ONCE` (`hooks/animations/gsap.ts`) anima igual pero deja el trigger vivo.
- **Lo que solo existe con la secuencia corriendo lo aplica el hook.** Los márgenes negativos de Soluciones (`trim` en `useStickySequence`) muerden el aire del escenario fijo; como clases fijas, en mobile —sin escenario— encimaban el índice con el titular y el último botón con "Tu próximo paso".
- **Nada que cambie por cuadro va a estado de React.** El avance de la secuencia va en una variable CSS (`SEQUENCE_PROGRESS_VAR`); como estado re-renderizaba la sección entera en cada cuadro del scroll.

### 4.5 Sin strings mágicos

Rutas → `constants/routes.*.ts`. Datos de la marca → `constants/site.ts`. **Todo texto visible → los diccionarios de `src/i18n/dictionaries/`.** Ningún path literal en un `<Link>` ni ningún texto de UI inline en JSX.

**Excepción deliberada: el panel.** Su texto vive en `src/i18n/dictionaries/admin.ts` (`adminCopy`), **solo en español** y fuera del tipo `Dictionary` (que exige es/en/pt): es una herramienta interna de Kora. Sus rutas van en `ROUTES_ADMIN` (`routes.admin.ts`) y no llevan idioma. Los nombres de categorías y relevancias que muestra el editor salen del diccionario `es` del sitio, para que coincidan con lo publicado.

---

### 4.6 Internacionalización

Tres idiomas: **es** (default), **en**, **pt**. Patrón nativo de App Router, sin dependencias extra.

- `src/i18n/config.ts` — lista de idiomas, default, `lang` de HTML. Agregar un idioma es sumarlo acá y crear su diccionario; rutas, selector y `generateStaticParams` se derivan solos.
- `src/i18n/dictionaries/es.ts` es la **fuente de verdad del tipo**. `en` y `pt` se tipan contra él: si falta una clave, no compila.
- `src/middleware.ts` redirige cualquier ruta sin prefijo al idioma del `Accept-Language`, o al default.
- Cada idioma se **prerenderiza estático** (`/es`, `/en`, `/pt`) vía `generateStaticParams`.

Los Server Components leen el diccionario con `getDictionary(locale)` y pasan **solo la porción que corresponde** a cada sección (`dict.hero`, `dict.faqs`, …). No hay Context de i18n: el texto baja por props, que es lo que permite prerenderizar.

Las rutas de `ROUTES_APP` son funciones que reciben el `locale`, porque toda URL lleva prefijo de idioma.

> Los slugs (`consultoria`, `automatizaciones`, `capacitaciones`, y los del blog) **no** se traducen: son identificadores, y sirven de clave tanto en el diccionario como en la ruta.

### 4.7 Blog: base, panel y revalidación

Diseño completo en `docs/superpowers/specs/2026-12-01-panel-blog-design.md`; puesta en marcha en `docs/panel-blog.md`.

- **Una nota es un `PostContent`** (`features/blog/model`): los 3 idiomas comparten el esqueleto (bloques, novedades, pasos) y cada texto es un `LocalizedText { es, en, pt }`. Así un idioma no puede tener un párrafo menos que otro. `toPostCopy(content, locale)` lo convierte al `PostCopy` que ya renderizaban las plantillas.
- **Dos copias por nota** en la tabla `posts`: `draft` (lo que se edita) y `published` (lo que muestra el sitio). Guardar escribe solo `draft`, con el esquema parcial. Publicar valida `draft` con el esquema completo (los 3 idiomas sin campos vacíos) y lo copia a `published`. Así un cambio a medio editar nunca aparece en el sitio.
- **El sitio sigue estático.** `src/server/posts/queries.ts` envuelve las consultas públicas en `unstable_cache` con el tag `posts`. Publicar, publicar cambios, despublicar, destacar y borrar una nota publicada llaman a `revalidateTag('posts')` (`server/posts/effects.ts`), y eso refresca la home, `/blog` y las notas en los 3 idiomas sin rebuild. Guardar un borrador no revalida. `[slug]` tiene `dynamicParams = true`: una nota publicada después del build se renderiza en el primer pedido y queda en caché.
- **Vista previa:** `/api/admin/preview?id=…&locale=…` activa el Draft Mode de Next y redirige a la nota en el sitio real, que entonces lee `draft` sin caché. Se sale con `/api/admin/preview/exit`.
- **Sin `DATABASE_URL` en local**, el blog público usa las 7 notas del seed (`server/posts/source.ts`) con un `console.warn`, y el panel muestra "Falta conectar la base de datos". Así cualquiera levanta y compila el proyecto sin credenciales. **En Vercel, sin `DATABASE_URL` el build falla** a propósito: publicar el seed escondería lo que Kora cargó.
- **Seguridad del panel:** dos capas.
  - El middleware verifica la firma de la cookie en `/admin/**` (redirige al login) y en `/api/admin/**` (responde 401). Sin sesión pasan solo el login (`/api/admin/session`) y la vista previa con su salida, que resuelven sus handlers. Una ruta nueva que tenga que quedar abierta se suma a `OPEN_ADMIN_API` en `middleware.ts`.
  - Cada Route Handler de `/api/admin/**` va además envuelto en `withAdmin` (`server/auth/guard.ts`): confirma que el usuario sigue existiendo, que la sesión es de su versión vigente y chequea el `Origin` en los métodos que modifican. El middleware corre en Edge y no puede leer la base: por eso hacen falta las dos.
  - El JWT lleva `v` (la `session_version` del usuario) y `aud` (el entorno: `VERCEL_ENV` o `development`). Cambiar o resetear la contraseña sube la versión y deja afuera todas las otras sesiones; un token de preview no vale en producción aunque los secretos coincidan.
  - 5 intentos fallidos en 15 minutos bloquean ese email 15 minutos. El intento se anota **antes** de verificar la contraseña: así una ráfaga en paralelo no verifica más de 5.
- **Portadas en Blob bajo `blog/<entorno>/`** (`production`, `preview`, `development`). El store es uno solo, y una base de preview o de desarrollo puede tener notas copiadas de producción: por eso cada entorno **borra solo lo suyo**. Una portada reemplazada se borra recién cuando ninguna de las dos copias la usa.
- **Dos pestañas no se pisan.** Cada nota tiene una `version` que sube con cada guardado, publicación, despublicación o descarte. El editor manda la versión que cargó; si la nota cambió desde entonces (otra pestaña, otra persona), el BFF responde 409 `CONFLICT` y no toca nada. Destacar y borrar no la exigen: destacar no cambia lo que se edita, y borrar pasa por una confirmación.
- **Migraciones:** `drizzle-kit` las genera en `server/db/migrations/` y Vercel las aplica solo en cada deploy (`vercel-build`), por WebSocket y en una sola transacción: una que falle no deja el esquema a medias. Necesita Node 22 o más (usa el `WebSocket` de Node). **El seed es manual**, una vez por base: si fuera en el build, resucitaría una nota que Kora borró.

---

## 5. Design system

Vive en `src/design-system/` y es la **única** fuente de valores visuales. Cero hexcodes en componentes.

Dos capas: **primitivos** (`colorPrimitives`, `radii`) y **semánticos** (`semanticColors`, `semanticRadii`). Los componentes consumen semánticos.

Tres formas de consumirlo: clases de Tailwind (preferido), objeto `tokens`, CSS variables.

Para repintar el sitio se editan **dos archivos**: `tokens/colors.ts` y `theme.css`.

El semántico **`danger`** (`text-danger`, `bg-danger-wash`, sobre el primitivo `red`) existe para los errores de los formularios del panel. El sitio público no lo usa.

Detalle en `src/design-system/README.md`.

### Tipografía

**Satoshi** (display/cuerpo) se sirve desde Fontshare vía `<link>` en `app/[locale]/layout.tsx`, en su **versión variable** (`satoshi@1`, pesos 300–900): Satoshi no tiene un Semibold estático, y los títulos de las cards de valor van en 600. **IBM Plex Mono** (eyebrows de la home) va por `next/font/google` en el mismo layout. **DM Sans** es la letra de lectura del blog (`font-reading`): va por `next/font/google` en `app/[locale]/blog/layout.tsx`, así que el resto del sitio no la descarga. **Pendiente:** auto-hospedar Satoshi y pasar a `next/font/local`.

El blog tiene su propia escala tipográfica (`editorialFontSizes`, clases `text-ed-*`): cada tamaño trae su interlineado y su tracking, sacados del diseño "Blog kora.". La base (DM Sans 17px, interlineado 1.6) está en `features/blog/blog.styles.ts`; en Satoshi va solo lo que declara `font-display`, siempre en peso 500 — el diseño del blog es liviano, no usa bold.

---

## 6. Estado de implementación

| Sección | Estado |
|---|---|
| Hero | ✅ propio, no el de `TIPO 5` (pedido de Lucas, sobre dos referencias de 21st.dev): pantalla completa (`min-h-svh`), titular + bajada + dos botones centrados, sobre un fondo animado de **metal naranja líquido** (`atoms/LivingGradient` + `useLivingGradient`, WebGL: relieve de ruido simplex iluminado, de cobre a crema, con grano) y un arco de "amanecer" abajo (`.hero-horizon` en `globals.css`): el borde de un círculo enorme con una banda de naranja metálico que se va a blanco, como la referencia "Build smarter tools" con otros colores. Titular de 58px de tope; los botones van 39px debajo de la bajada (36 + 3, pedido de Lucas). Sin rótulo, sin ítems y sin imagen. En pantallas bajas el arco asoma menos y el titular se topa por el alto, así entra entero en ~1280 × 550 |
| ¿Por qué Kora? (6 cards) | ✅ títulos en semibold |
| Soluciones (3 unidades de negocio) | ✅ encabezado "Una misma forma de pensar / Distintas formas de intervenir"; textos y botones según los comentarios de Luciana. En mobile no hay índice: cada unidad lleva su nombre arriba del título. En desktop índice + unidad van centrados, con el espacio entre los dos estirado hasta llenar el contenedor, así el título y la bajada quedan casi al centro de la página (a ~14px en 1440), y bajados 64px (`lg:pt-16`) para quedar centrados con el índice, a la altura de la unidad del medio; la secuencia pide 80vh de scroll por unidad (`VH_PER_STEP`) con una pausa corta (`dwell` 0.4): con más se sentía trabada |
| Método ("Kora en 4 pasos") | ✅ va debajo de las cards, como en `TIPO 5`; en desktop cada columna va centrada |
| Tu próximo paso (CTA) | ✅ |
| Una forma más simple de trabajar (Hoy → Con Kora) | ✅ 7 filas en una tabla de 896px (`max-w-comparison`) centrada, en espejo: "Hoy" a la izquierda, "Con Kora" a la derecha y la flecha en el centro; flechas con señal animada (`Comparison/useSignalFlow.ts`) |
| Blog en la home (3 cards) + Newsletter | ✅ con las notas publicadas en la base; con menos de 3 notas se repiten desde la más reciente (provisorio) |
| `/[locale]/blog` (portada + archivo filtrable) y `/[locale]/blog/[slug]` | ✅ medidas, textos, tipografía, etiquetas, newsletters y esquinas del diseño "Blog kora."; nav y fondo (Atmosphere) del sitio. La portada va al ancho del diseño, 1240 de máximo con 48 de padding (1144 de contenido, `Container width="blog"`), más angosta que la home; el rótulo queda a 199px de arriba y el "← Blog" de un artículo a 183, como en el diseño. Fechas "04 sep 2026" (día de dos cifras, mes de tres letras). Todas las páginas del blog cierran con el pie del diseño ("kora. Advisory · Procesos para PyMEs", `BlogFooter` en el layout del blog), con aire de más abajo donde lo taparía el botón de WhatsApp. Lee de Neon y se revalida al publicar (§4.7) |
| Panel del blog `/admin` | ✅ login, lista de notas con destacada, editor por plantilla (editorial / radar) en los 3 idiomas, portada a Blob, vista previa, publicar / publicar cambios / descartar / despublicar / borrar, cambio de contraseña. Las 7 notas del diseño se cargan con `db:seed` |
| FAQs | ✅ |
| Contacto (form + datos) | ✅ |
| Nav (desktop + mobile) + selector de idioma | ✅ Inicio · Soluciones · Nosotras · Blog · Contacto; "Soluciones" va sin submenú, directo a su sección de la home. Sin botón de "Agendar consulta" (lo sacó Lucas): la acción está en el hero, en "Tu próximo paso" y en el botón de WhatsApp. En desktop es una grilla `1fr auto 1fr`: los links centrados en la página y el "ES" corrido un 30% de su columna hacia el menú (Lucas lo quería más cerca: ~220px de "Contacto" a 1440, antes 312) |
| `/[locale]/nosotras` | ✅ orden pedido por Lucas, no el de `TIPO 3`: hero, equipo ("Las personas detrás de Kora"), recorrido ("Nosotras" + "El equipo detrás de kora"), proceso ("¿Cómo lo hacemos?") y valores. Las cards del equipo se dan vuelta (`useFlipCard`) y atrás muestran una descripción en blanco sobre el metal naranja del hero (`bg-metal-surface`, `shadow-metal`); el "+" del frente avisa que hay dorso |
| Escala en desktop | ✅ desde `lg` la base de los rem es el menor entre ancho / 90 y alto / 50, entre 14 y 16px (`globals.css`): en una notebook con Windows al 125–150% (~1536 × 700) todo se achica junto, como un zoom de la página. En 1440 × 800 o más queda igual que antes |
| i18n es / en / pt | ✅ prerenderizado por idioma |
| BFF `/api/contact`, `/api/newsletter` | ✅ degradan a 202 sin backend |
| Botón de WhatsApp | ✅ `atoms/WhatsAppButton`, fijo abajo a la derecha en todas las páginas, estático. Lleva el logo oficial a color (`WHATSAPP_LOGO`: globo blanco, círculo verde en degradé y auricular blanco, trazado de Simple Icons), con `drop-shadow-whatsapp` para que la sombra siga la colita; en "Hoy → Con Kora" va en trazo (`WHATSAPP_GLYPH`), como los demás íconos. Los toasts van arriba al centro para no taparlo |
| Pantalla de error | ✅ `organisms/ErrorBoundary` en el layout: en vez del "Application error" en blanco de Next muestra un mensaje traducido (`dict.errorPage`) con "Recargar" e "Ir al inicio"; si el error es de un deploy viejo (chunk que ya no existe), recarga sola una vez |
| Páginas `/[locale]/soluciones/*` | ⛔ **no existen**, y nada las enlaza: el nav va a la sección de la home y los tres botones de Soluciones van al WhatsApp de Kora (`CONTACT_INFO.whatsappUrl`) |

### Deuda conocida

- **Traducciones en/pt**: hechas por Claude, no revisadas por un hablante nativo ni por Kora. Revisar antes de publicar.
- **Respuestas de las FAQs**: redacción propia, el diseño solo trae las preguntas. Confirmar con Kora.
- **Descripciones del dorso de las cards del equipo** (`about.team.members.*.bio`): borrador de Claude armado con lo que dice el recorrido, en los tres idiomas. Que cada fundadora confirme o mande la suya.
- **"Una forma más simple de trabajar"**: el en/pt es de Claude. Diferencias deliberadas con la captura de `TIPO 5`: el rótulo mono va a 11px (mide 10), las filas tienen todas el mismo alto (en la captura la 3 y la 6 tienen más aire), "Información duplicada" va con mayúscula y el ícono de WhatsApp está dibujado a mano (lucide no trae logos).
- **Hero sin imagen**: el hero de pantalla completa no lleva foto. La laptop y el pedestal del hero de `TIPO 5` quedaron en el historial de git (`hero-laptop.png`, `hero-pedestal.png`). La foto anterior (`public/images/hero-kora.png`) quedó como portada provisoria de dos notas del blog.
- **Iconos de las cards de valor**: se usan equivalentes de `lucide-react`; los originales son de un design kit de Figma.
- **Banner del método**: es una imagen, y por lo tanto **no se traduce**. Si se necesita responsive real, texto seleccionable o multilenguaje, hay que reconstruirlo en HTML.
- **Notas del blog**: el seed trae las 7 del diseño (`server/db/seed/posts/`, entran a la base con `db:seed`, que no toca las que ya están). De 2 el diseño trae el texto completo; de las otras 5 solo título, bajada, fecha, categoría y minutos: **el cuerpo de esas 5 es un borrador de Claude**, que Kora tiene que revisar (se edita desde el panel). Las traducciones en/pt de las 7 son de Claude. Las portadas de las 5 nuevas son provisorias: repiten las 3 fotos que ya había.
- **Portadas huérfanas**: si alguien sube una portada y sale del editor sin guardar, el archivo queda en Blob sin que ninguna nota lo use. No rompe nada (son pocos KB y el plan gratis sobra); si algún día molesta, se limpia comparando el listado de `blog/<entorno>/` contra las portadas de la base.
- **Vercel Hobby es para uso personal no comercial** según su política. El sitio de Kora ya vivía ahí antes del panel. Si Vercel lo objetara, el plan Pro lo resuelve sin tocar código.
- **Contacto y newsletter** siguen apuntando a `BACKEND_URL`, que no existe: responden 202 y dejan el mensaje en el log. Falta decidir a dónde van (mail, la base, un servicio de newsletter).
- **Nav sobre el hero**: en Figma va dentro de la tarjeta de imagen; acá es `fixed` transparente que pasa a sólido al scrollear.

### Trampas ya pisadas (no repetir)

- **`tailwind-merge` no conoce las escalas custom.** Sin registrarlas en `utils/cn.ts`, clasifica `text-fluid-*` como *color* y las borra en cuanto sigue un `text-heading`. Ya está resuelto — si se agrega un tamaño nuevo al preset, hay que sumarlo también al `classGroups` de `cn.ts`.
- **El orden importa dentro de `cn()`**: un `text-{size}` pisa cualquier `leading-*` anterior. El line-height va *después* del tamaño.
- **No correr `npm run build` con el dev server levantado**: se pisan los artefactos de `.next` y el dev empieza a tirar errores de React Client Manifest. Parar el dev primero.
- **Los márgenes de las máscaras de SplitText colapsan.** `roomForDescenders` (`hooks/animations/gsap.ts`) pone el margen negativo de cada salto de línea de un solo lado; con un margen arriba y otro abajo en cada máscara, CSS aplicaba uno solo y cada renglón sumaba 0.12em de aire.
- **Nada de `min()`/`max()` en el tamaño de un `radial-gradient`**: Chrome descarta la declaración entera y el elemento se queda sin fondo. Usar un porcentaje o un px.
- **Cada página declara sus metadatos con `pageMetadata` (`src/lib/seo.ts`).** Si no, hereda los del layout, que son los de la home: Nosotras y el blog tenían canonical `/es` (para Google, copias de la home) y al compartirlas se veían como la home. Una página nueva lleva `title` + `...pageMetadata({ locale, route, title, description })`.
- **Sin `experimental.viewTransition`**: esa flag hace que Next mande a producción el React *experimental*, y el sitio no usa `<ViewTransition>`. Sacarla bajó 12 kB de JS (comprimido) en todas las páginas.
- **El preset de Tailwind se lee al arrancar el dev server.** Un cambio en `tailwind.preset.ts` (o en un token que se use en `globals.css` con `theme()`) no aparece hasta reiniciar `npm run dev`.
- **El arco del hero es un hueco, no un círculo pintado.** `.hero-horizon-surface` (el `<section>`) le recorta un círculo al hero con `mask-image` y adentro se ve la página: un círculo crema encima del fondo animado dejaba una costura con lo que sigue. La banda metálica (`.hero-horizon-arc`, `bg-horizon-band` + reflejos `bg-horizon-sheen`) va **afuera** del `<section>`, en el contenedor `.hero-horizon`: adentro del círculo el hero es transparente y la banda se recortaría con él. El tamaño va por variables y por breakpoint, nunca con `max()`/`clamp()`: termina en el tamaño de un `radial-gradient`.
- **El arco tiene que tocar los costados por encima del pie del hero.** Si el círculo es muy cerrado para lo que asoma, se va por abajo antes de llegar al borde y en las esquinas queda un escalón (el fondo del hero corta en seco). La flecha, R − √(R² − (50vw)²), tiene que quedar por debajo de `horizonRise`; por eso ancho y alto van los dos en `vw` (`tokens/spacing.ts`). La banda se apaga con un degradé vertical antes del pie del hero, para que en las esquinas no la corte.
- **El fondo animado del hero es liviano a propósito.** Son ocho ruidos por píxel (la normal del relieve sale de tres muestras que comparten la deformación). Se dibuja a la mitad de resolución y a 30 cuadros (`livingGradient` en `tokens/motion.ts`), se pausa fuera de pantalla y arranca invisible hasta dibujar el primer cuadro (`data-ready`): si no hay WebGL se ve `bg-hero-fallback`. El grano va en una capa CSS aparte, no en el shader: a media resolución quedaría en bloques. Clases con atributos (`[&[data-ready]]`) van escritas literales: Tailwind no ve las que se arman con variables.
- **En desktop el rem no vale siempre 16px.** Se achica hasta 14 en pantallas más chicas o más bajas que 1440 × 800 (ver "Escala en desktop" arriba). Lo que tenga que achicarse con el resto va en rem; lo que vaya en px queda fijo. Los breakpoints no cambian: las media queries en rem miden contra el tamaño por defecto del navegador. Si una pantalla "se ve con zoom" en otra compu, mirar primero si Chrome tiene zoom puesto para el sitio (aparece una lupa en la barra de direcciones; Ctrl+0 lo vuelve a 100%).
- **El fondo (`Atmosphere`) va quieto, sin parallax ni `will-change`.** Cada forma tenía su parallax atado al scroll: entre 12 y 30 capas enormes, con 140–200px de blur y algunas con `mix-blend-mode`, recompuestas en cada cuadro. Era lo que trababa la página (lo marcó Kora). El desplazamiento era tan sutil que sin él el fondo se ve igual.
- **Un componente cliente que importa un módulo de `src/server/` se lleva todo lo que ese módulo importa.** El formulario de contraseña tomaba el largo mínimo de `server/auth/login.ts` y arrastraba `node:crypto` y Drizzle al navegador. Las constantes que comparten cliente y servidor van en un archivo sin dependencias (`server/auth/password-rules.ts`, `features/blog/model/slug.ts`).
- **El barrel de `atoms/Logo` trae el logo animado con GSAP.** El panel importa `KoraWordmark` directo de su archivo.
- **`neon-http` no tiene `db.transaction()`.** Lo que tiene que ser atómico va en una sola sentencia SQL (destacar es `UPDATE posts SET featured = (id = $1) WHERE featured OR id = $1`) o en `db.batch()`. La excepción es `db:migrate`, que va por WebSocket justamente para tener transacción.
- **`server-only` tira error fuera de Next**, también en Vitest. `vitest.config.ts` lo resuelve a su `empty.js`.

---

## 7. Convenciones

### 7.1 Commits — Conventional Commits en español

Tipos: `agregar`, `corregir`, `refactorizar`, `estilo`, `documentar`, `probar`, `tarea`, `eliminar`.

```
<tipo>(<alcance>): <descripción en imperativo, minúsculas>
```

Ejemplo: `agregar(home): implementar seccion de faqs con acordeon`

### 7.2 TypeScript

`strict: true`. Nada de `any` salvo en límites del sistema, con un comentario `// why:`. Tipos de dominio con sustantivo (`BusinessUnit`, `PostPreview`); inputs con sufijo (`ContactInput`).

### 7.3 Clean code

Una función, una cosa. Nombres autoexplicativos. Sin código muerto ni `console.log` sueltos (los `console.warn` del BFF son logging deliberado).

---

## 8. Comandos

```bash
npm install       # instalación
npm run dev       # desarrollo
npm run build     # build de producción
npm run start     # servir el build
npm run lint      # eslint
npm run type-check # tsc --noEmit
npm run format    # prettier
npm test          # vitest (la base se prueba en memoria con PGlite: no necesita Neon)

npm run db:generate  # genera una migración SQL después de cambiar server/db/schema.ts
npm run db:migrate   # aplica las migraciones a la DATABASE_URL del entorno
npm run db:seed      # carga las 7 notas del diseño (idempotente: no toca las que ya están; a mano, por base)
npm run admin:usuario -- <email> "<Nombre>"  # crea una cuenta del panel o le resetea la contraseña
```

En Vercel corre `vercel-build` (`db:migrate && next build`) en lugar de `build`. Los comandos de base usan la `DATABASE_URL` del entorno y muestran el host antes de escribir: para apuntar a producción hay que pasarla a propósito.

Variables de entorno — copiar `.env.example` a `.env.local`:

```
NEXT_PUBLIC_APP_URL=    # opcional: sin ella, en Vercel se usa el dominio de producción (src/lib/seo.ts)
DATABASE_URL=           # Neon. En local, la rama "desarrollo"; sin ella el blog usa el seed y el panel no anda
SESSION_SECRET=         # firma la sesión del panel; 32 caracteres o más, distinto en cada entorno
BLOB_READ_WRITE_TOKEN=  # Vercel Blob, para subir portadas
BACKEND_URL=            # contacto y newsletter (sin backend todavía); solo server-side
BACKEND_TOKEN=
```

En Vercel, `DATABASE_URL` y `BLOB_READ_WRITE_TOKEN` las crean las integraciones de Neon y Blob; `SESSION_SECRET` se carga a mano. La puesta en marcha paso a paso está en `docs/panel-blog.md`.

**Dominio:** el sitio toma su dirección pública de `siteUrl()` (`src/lib/seo.ts`): `NEXT_PUBLIC_APP_URL` si está, si no `VERCEL_PROJECT_PRODUCTION_URL`. Al conectar un dominio en Vercel no hay que tocar código: alcanza con un redeploy, porque las páginas se generan en el build. Si `NEXT_PUBLIC_APP_URL` está cargada en Vercel con una URL vieja, pisa al dominio.

Nada con prefijo `NEXT_PUBLIC_` puede contener secretos: se inlinea al bundle del cliente.

---

## 9. Cómo evolucionar este documento

Cuando una decisión cambie, editar la sección correspondiente — no agregar un addendum al final. Si el cambio invalida una convención previa, dejar un commit `documentar(claude): ...` explicando el porqué.

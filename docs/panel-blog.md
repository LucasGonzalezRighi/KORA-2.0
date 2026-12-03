# Panel del blog — puesta en marcha y mantenimiento

Guía para Lucas. Cómo funciona por dentro: `CLAUDE.md` §4.7 y el diseño en `docs/superpowers/specs/2026-12-01-panel-blog-design.md`.

El panel vive en **`/admin`**. Kora entra con email y contraseña, carga las notas en los 3 idiomas y las publica; el blog se actualiza en segundos, sin deploy.

---

## 1. Qué hay que tener

| Pieza | Para qué | Dónde se crea | Variable |
|---|---|---|---|
| Base **Neon** (Postgres, gratis) | las notas y las cuentas | Vercel → Storage → Neon | `DATABASE_URL` |
| Store de **Vercel Blob** (gratis) | las portadas | Vercel → Storage → Blob | `BLOB_READ_WRITE_TOKEN` |
| Secreto de sesión | firma la cookie del login | lo generás vos | `SESSION_SECRET` |

Ninguna de las tres lleva prefijo `NEXT_PUBLIC_`, y ninguna se pega en un chat ni se commitea.

Tres entornos, cada uno con su base:

| Entorno | Base | Portadas en Blob |
|---|---|---|
| Producción (`main`) | rama principal de Neon | `blog/production/` |
| Preview (cualquier otra rama en Vercel) | una rama de Neon por deploy, copia de producción | `blog/preview/` |
| Local | rama **`desarrollo`** de Neon | `blog/development/` |

Cada entorno borra solo las portadas de su carpeta: borrar una nota en el preview nunca toca una portada que usa producción.

---

## 2. Puesta en marcha (una sola vez)

### 2.1 Neon

1. Vercel → el proyecto → **Storage** → **Create Database** → **Neon**. Plan gratis, región **US East** (la misma que las funciones de Vercel, así cada consulta no cruza el continente).
2. Al conectarla al proyecto:
   - **Environments:** solo **Production y Preview**. Development no: `vercel env pull` traería al `.env.local` la base de producción, y los comandos locales escribirían ahí.
   - **Create database branch for deployment:** marcá **Preview** y dejá **Production sin marcar**. Preview le da a cada deploy de preview su propia rama, copia de producción; sin eso, los previews escriben en la base de producción. Con Production marcado, cada deploy de producción escribiría en una rama nueva y lo cargado se perdería con el siguiente.
   - **Custom prefix:** `DATABASE`, en mayúsculas, para que la variable sea `DATABASE_URL`.
3. Abrí la consola de Neon (**Open in Neon**) → **Branches** → **Create a branch manually**: nombre **`desarrollo`**, parent `main`, **Auto-delete: Never**. Si queda en 1 día, la rama desaparece y el `.env.local` apunta a una base que ya no existe.
4. En la rama `desarrollo`, **Connect** con *connection pooling* prendido (el host lleva `-pooler`) → **Copy snippet**.
5. Pegala en `.env.local` como `DATABASE_URL=...`.

### 2.2 Vercel Blob

1. Vercel → **Storage** → **Create** → **Blob**. Conectalo al proyecto en Production y Preview, con el prefijo que trae: eso crea `BLOB_READ_WRITE_TOKEN`.
2. Desde la página del store, copiá el token a `.env.local` como `BLOB_READ_WRITE_TOKEN=...`.

### 2.3 Secreto de sesión

Generá un valor aleatorio por entorno (32 caracteres o más):

```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```

- Uno en Vercel → Settings → **Environment Variables** → `SESSION_SECRET`, marcado **solo para Production**.
- **Otro distinto**, la misma variable marcada **solo para Preview**. Los previews copian las cuentas de producción y corren código sin mergear: con el mismo secreto, una sesión abierta en un preview serviría en producción.
- **Un tercero** en `.env.local`.

Cambiar el secreto cierra la sesión de todos (sirve si alguna vez sospechás que se filtró). Para cerrar las sesiones de una sola persona alcanza con cambiarle o resetearle la contraseña (§3).

### 2.4 La base de desarrollo

Con `.env.local` completo, desde la carpeta del proyecto:

```powershell
npm run db:migrate
```

```powershell
npm run db:seed
```

```powershell
npm run admin:usuario -- tu@email.com "Tu nombre"
```

Cada comando muestra primero el host de la base a la que va a escribir: tiene que ser el de la rama `desarrollo`. `admin:usuario` imprime una contraseña temporal; el panel pide cambiarla al entrar.

Probá en local: `npm run dev` y entrá a http://localhost:3000/admin.

### 2.5 La base de producción

Hay que hacerlo **antes de mergear a `main`**: sin el seed, el blog de producción quedaría vacío apenas se despliegue.

Los comandos leen `.env.local`, que apunta a `desarrollo`. Para apuntar a producción, la variable se pasa en la terminal y gana sobre el archivo. `Read-Host` la pide sin que quede guardada en el historial de PowerShell:

```powershell
$env:DATABASE_URL = Read-Host "DATABASE_URL de producción"
```

```powershell
npm run db:migrate
```

```powershell
npm run db:seed
```

```powershell
npm run admin:usuario -- persona@kora.com "Nombre"
```

Un `admin:usuario` por cada persona de Kora; pasale a cada una su contraseña temporal por un canal privado. Al terminar, cerrá la terminal o borrá la variable:

```powershell
Remove-Item Env:DATABASE_URL
```

> **No crees un `.env.production.local`.** Los comandos y `npm run build` lo leen antes que `.env.local`, así que desde ese momento todo apuntaría a producción sin que lo pidas.

Las migraciones también corren solas en cada deploy de Vercel (`vercel-build`), así que después de esto no hace falta volver a migrar a mano. El seed no: es manual a propósito, para no resucitar una nota que Kora borró.

### 2.6 Preview y `main`

1. Push de la rama `agregar/panel-blog`. Vercel arma un preview con su propia rama de base, copiada de producción (con las 2 notas y las cuentas).
2. En el preview: entrar a `/admin`, publicar una nota de prueba, ver que aparece en `/es/blog`, `/en/blog`, `/pt/blog` y en la home, y borrarla.
3. Si todo anda, merge a `main`.

---

## 3. Cuentas

**Crear una cuenta o resetear una contraseña:** el mismo comando. Si el email ya existe, le pone una contraseña temporal nueva, cierra todas sus sesiones abiertas y le pide cambiarla al entrar. Cambiar la contraseña desde el panel también cierra las sesiones de esa cuenta en otras computadoras.

```powershell
npm run admin:usuario -- persona@kora.com "Nombre"
```

(Contra producción, con la variable como en §2.5.)

**Ver las cuentas:** en la consola de Neon → SQL Editor, sobre la rama que corresponda:

```sql
SELECT email, name, must_change_password, created_at FROM users ORDER BY created_at;
```

**Sacarle el acceso a alguien:** borrar la cuenta la deja afuera en el acto, aunque tenga la sesión abierta. Sus notas quedan; en la lista dejan de mostrar quién las editó por última vez.

```sql
DELETE FROM users WHERE email = 'persona@kora.com';
```

**Bloqueo por intentos:** 5 contraseñas incorrectas en 15 minutos bloquean ese email por 15 minutos. Se destraba solo.

---

## 4. Cómo se usa el panel

- **Nueva nota:** se elige la plantilla (editorial o Radar IA). No se puede cambiar después.
- **Las pestañas ES / EN / PT** cambian el idioma en el que se escribe. Los bloques, novedades y pasos son los mismos en los tres: agregar un párrafo lo agrega en los tres idiomas.
- **Guardar** guarda el borrador, aunque esté incompleto. No cambia nada del sitio.
- **Vista previa** abre la nota en el sitio real, en el idioma de la pestaña, con lo guardado.
- **Publicar** exige los tres idiomas completos; si falta algo, el panel lista qué y dónde. Si la fecha está vacía, se usa la de hoy.
- **Editar una nota publicada** no cambia el sitio hasta **Publicar cambios**. **Descartar cambios** vuelve a lo publicado.
- **Despublicar** la saca del sitio y la deja como borrador.
- **Borrar** es para siempre, y borra también su portada.
- **La estrella** de la lista elige la nota destacada del blog (solo entre las publicadas). Si no hay ninguna, se destaca la más reciente.
- **Portadas:** JPG, PNG o WebP, hasta 4 MB.

---

## 5. Si algo falla

| Síntoma | Causa probable |
|---|---|
| `/admin` dice "Falta conectar la base de datos" | falta `DATABASE_URL` en ese entorno |
| `/admin` lleva al login y dice "Falta SESSION_SECRET" | falta `SESSION_SECRET`, o tiene menos de 32 caracteres |
| No deja subir la portada | falta `BLOB_READ_WRITE_TOKEN` |
| El deploy de Vercel falla con "Falta DATABASE_URL" | la integración de Neon no está conectada a ese entorno |
| El deploy falla con "db:migrate necesita Node 22 o más" | el proyecto de Vercel está en una versión vieja de Node: cambiarla a 22.x en *Settings → Build and Deployment* |
| Al guardar dice "La nota cambió en otra pestaña o la editó otra persona" | la nota está abierta en dos lugares y el otro guardó primero: copiar lo que no se guardó, recargar y volver a pegarlo |
| En el editor aparece "Tu sesión venció" | entrar de nuevo con el botón "Abrir otra pestaña" y después volver a guardar: lo escrito sigue en la pestaña del editor |
| Publiqué y el blog no cambió | recargá sin caché; si sigue igual, revisá los logs de la función en Vercel |
| En local el blog muestra las 2 notas de siempre y el panel no anda | `.env.local` sin `DATABASE_URL`: es el modo sin base, a propósito |

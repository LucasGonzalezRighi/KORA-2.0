import type { Metadata } from 'next';

import { SITE } from '@/constants/site';
import { DEFAULT_LOCALE, HTML_LANG, LOCALE_CODES, type Locale } from '@/i18n/config';

/** Dónde corre el sitio en desarrollo. */
const LOCAL_URL = 'http://localhost:3000';

/**
 * Dirección pública del sitio: la base de todas las URLs absolutas de los
 * metadatos (canonical, hreflang, Open Graph).
 *
 * En orden:
 * 1. `NEXT_PUBLIC_APP_URL`, si está definida: para forzar un dominio a mano.
 * 2. `VERCEL_PROJECT_PRODUCTION_URL`: la completa Vercel con el dominio de
 *    producción del proyecto. Con un dominio propio conectado es ese (el más
 *    corto: `kora.com.ar` antes que `www.kora.com.ar`); sin dominio, el
 *    `.vercel.app`. Así conectar el dominio no pide tocar código, solo un
 *    redeploy: las páginas se generan estáticas en el build.
 *    Los deploys de preview también apuntan a producción, que es lo correcto:
 *    el canonical de una preview tiene que ser la página publicada.
 * 3. `localhost`, en desarrollo.
 */
export function siteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_APP_URL;
  if (explicit) return new URL(explicit);

  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (production) return new URL(`https://${production}`);

  return new URL(LOCAL_URL);
}

type PageMetadataInput = {
  locale: Locale;
  /** La ruta de la página, como función del idioma (una de `ROUTES_APP`). */
  route: (locale: Locale) => string;
  /** Título para cuando se comparte el link (WhatsApp, LinkedIn). */
  title: string;
  description: string;
  type?: 'website' | 'article';
};

/**
 * Metadatos que **cada página** tiene que declarar por su cuenta: la URL
 * canónica, sus versiones en los otros idiomas y la vista previa al compartir.
 *
 * Si una página no los declara, hereda los del layout, que son los de la home:
 * Nosotras y el blog le decían a Google que su dirección oficial era `/es`
 * (para Google, copias de la home) y al compartirlas se veían como la home.
 *
 * El `title` del documento no va acá: cada página lo pone aparte, porque el
 * layout le suma " · Kora Advisory" con su `template`.
 */
export function pageMetadata({
  locale,
  route,
  title,
  description,
  type = 'website',
}: PageMetadataInput): Metadata {
  const url = route(locale);

  return {
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(LOCALE_CODES.map((code) => [HTML_LANG[code], route(code)])),
        'x-default': route(DEFAULT_LOCALE),
      },
    },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: SITE.name,
      // Open Graph escribe el idioma con guion bajo: `es_AR`, no `es-AR`.
      locale: HTML_LANG[locale].replace('-', '_'),
    },
  };
}

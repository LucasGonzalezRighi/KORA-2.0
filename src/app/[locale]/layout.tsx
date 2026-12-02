import type { Metadata } from 'next';
import { IBM_Plex_Mono } from 'next/font/google';
import { notFound } from 'next/navigation';
import { Toaster } from 'sonner';

import { Atmosphere } from '@/components/atoms/Atmosphere';
import { WhatsAppButton } from '@/components/atoms/WhatsAppButton';
import { ErrorBoundary } from '@/components/organisms/ErrorBoundary';
import { Nav } from '@/components/organisms/Nav';
import { ROUTES_APP } from '@/constants/routes.app';
import { CONTACT_INFO, SITE } from '@/constants/site';
import { LocaleTransitionProvider } from '@/features/locale-transition';
import { HTML_LANG, LOCALE_CODES, getDictionary, isLocale } from '@/i18n';
import { pageMetadata, siteUrl } from '@/lib/seo';

import '../globals.css';

/** Auto-hospedada por Next en build. Expone la variable que consume el preset. */
const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-plex-mono',
  display: 'swap',
});

/** Prerenderiza una versión estática por idioma. */
export function generateStaticParams() {
  return LOCALE_CODES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dict = getDictionary(locale);
  const homeTitle = `${SITE.name} — ${dict.meta.tagline}`;

  /*
    Los metadatos de la home. Las demás páginas declaran los suyos con
    `pageMetadata`: si no, heredarían estos y quedarían como copias de la home.
  */
  return {
    metadataBase: siteUrl(),
    title: { default: homeTitle, template: `%s · ${SITE.name}` },
    ...pageMetadata({
      locale,
      route: ROUTES_APP.home,
      title: homeTitle,
      description: dict.meta.description,
    }),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);

  return (
    <html lang={HTML_LANG[locale]} className={plexMono.variable}>
      <head>
        {/*
          Satoshi es de Fontshare y no está en Google Fonts, así que va por CDN.
          Para producción conviene bajarla a `public/fonts` y pasar a
          `next/font/local`, para no depender de un tercero en el render.

          `satoshi@1` es la versión variable (pesos 300 a 900, un solo
          archivo). Satoshi no tiene un Semibold estático: con los pesos
          sueltos (300, 400, 500, 700, 900) un `font-semibold` caía en Bold.
          Los títulos de las cards de valor van en 600.

          Dos `preconnect` porque son dos servidores: la hoja de estilos sale de
          `api.fontshare.com` y el archivo de la fuente, de `cdn.fontshare.com`.
          Sin el segundo, la conexión a la CDN recién se abre cuando llega la
          hoja, y en el celular eso es un viaje de ida y vuelta más antes de
          poder pintar el texto.
        */}
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@1&display=swap" />
      </head>
      <body>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-pill focus:bg-heading focus:px-6 focus:py-3 focus:text-on-inverse"
        >
          {dict.nav.skipToContent}
        </a>

        {/*
          El provider envuelve al nav y al contenido porque la transición tiene
          que poder animar la página desde un clic que ocurre en el nav.

          El boundary va por fuera de todo: si lo que falla es el nav o el
          fondo, también tiene que atraparlo.
        */}
        <ErrorBoundary copy={dict.errorPage} homeHref={ROUTES_APP.home(locale)}>
          <LocaleTransitionProvider>
            <Atmosphere />
            <Nav locale={locale} dict={dict} />
            <main id="contenido">{children}</main>
          </LocaleTransitionProvider>
        </ErrorBoundary>

        <WhatsAppButton href={CONTACT_INFO.whatsappUrl} label={dict.whatsappButton.label} />

        {/* Arriba al centro: abajo a la derecha está el botón de WhatsApp. */}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}

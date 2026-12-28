import { DM_Sans } from 'next/font/google';

import { BlogFooter } from '@/features/blog';
import { getDictionary, isLocale } from '@/i18n';

/**
 * DM Sans es la letra del texto corrido del blog (diseño "Blog kora."). Va en
 * este layout y no en el raíz para que solo la descarguen las páginas del blog:
 * Next la auto-hospeda y la precarga únicamente en las rutas que la usan.
 *
 * Es variable, así que un solo archivo cubre el 400 del cuerpo y el 600 de la
 * firma. Expone la variable que consume `font-reading` del preset.
 */
const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

/** Todas las páginas del blog —portada y artículos— cierran con el pie del diseño. */
export default async function BlogLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <div className={dmSans.variable}>
      {children}
      {/* Un idioma inválido lo resuelve la página con `notFound()`: acá solo no se pinta el pie. */}
      {isLocale(locale) ? <BlogFooter dict={getDictionary(locale).blogPage.footer} /> : null}
    </div>
  );
}

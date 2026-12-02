import type { Metadata } from 'next';
import { Toaster } from 'sonner';

import { adminCopy } from '@/i18n/dictionaries/admin';

import '../globals.css';

/**
 * Layout raíz del panel del blog. Vive fuera de `[locale]`: es una
 * herramienta interna, solo en español, sin el nav ni el fondo del sitio.
 */
export const metadata: Metadata = {
  title: { default: adminCopy.meta.title, template: adminCopy.meta.titleTemplate },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        {/* Satoshi variable, como en el sitio (ver `app/[locale]/layout.tsx`). */}
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@1&display=swap" />
      </head>
      <body className="min-h-dvh">
        {children}
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}

import type { ReactNode } from 'react';

// Directo del archivo: el barrel también trae el Logo animado (GSAP), que el panel no usa.
import { KoraWordmark } from '@/components/atoms/Logo/KoraWordmark';
import { adminCopy } from '@/i18n/dictionaries/admin';

/** Tarjeta centrada del login y del cambio de contraseña obligatorio. */
export function AuthCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center gap-6 px-4 py-12">
      <div className="flex items-center gap-3">
        <KoraWordmark className="h-7 w-auto text-heading" />
        <span className="text-sm text-muted">{adminCopy.brand}</span>
      </div>
      <div className="flex flex-col gap-6 rounded-card border border-hairline bg-surface p-6 sm:p-8">
        <h1 className="text-2xl font-medium">{title}</h1>
        {children}
      </div>
    </main>
  );
}

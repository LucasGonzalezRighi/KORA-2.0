'use client';

import { Button, buttonClasses } from '@/components/atoms/Button';
import { Container } from '@/components/atoms/Container';
import type { Dictionary } from '@/i18n';

export type ErrorCopy = Dictionary['errorPage'];

type ErrorFallbackProps = {
  copy: ErrorCopy;
  homeHref: string;
};

/**
 * Lo que se ve en lugar de la página cuando algo falla en el navegador.
 *
 * Los dos caminos recargan la página entera: "ir al inicio" es un `<a>` común y
 * no un `<Link>`, porque una navegación del lado del cliente podría volver a
 * pedir el mismo pedazo de JS que acaba de fallar.
 */
export function ErrorFallback({ copy, homeHref }: ErrorFallbackProps) {
  return (
    <Container className="flex min-h-svh flex-col items-center justify-center gap-6 py-section-y text-center">
      <span aria-hidden className="h-0.5 w-12 bg-accent-mark/80" />

      <h1 className="max-w-[20ch] font-display text-fluid-section-sm font-medium leading-snug tracking-tight text-heading">
        {copy.title}
      </h1>

      <p className="max-w-md font-display text-md leading-body text-body">{copy.description}</p>

      <div className="mt-2 flex flex-col items-center gap-3 sm:flex-row">
        <Button variant="solid" size="lg" onClick={() => window.location.reload()}>
          {copy.retry}
        </Button>
        <a href={homeHref} className={buttonClasses('outline', 'lg')}>
          {copy.home}
        </a>
      </div>
    </Container>
  );
}

'use client';

import { unstable_rethrow, usePathname } from 'next/navigation';
import { Component, type ReactNode } from 'react';

import { type ErrorCopy, ErrorFallback } from './ErrorFallback';
import { isStaleDeployError, reloadOnce } from './staleDeploy';

type ErrorBoundaryProps = {
  copy: ErrorCopy;
  homeHref: string;
  children: ReactNode;
};

/**
 * Atrapa cualquier error de render en el navegador y muestra `ErrorFallback`
 * en vez de la pantalla en blanco de Next ("Application error: a client-side
 * exception has occurred").
 *
 * Es un boundary propio y no un `error.tsx` porque el texto tiene que llegar
 * por props desde el layout, como el resto del sitio: un `error.tsx` no recibe
 * props y tendría que importar los tres diccionarios en el bundle del cliente.
 *
 * Al cambiar de ruta se resetea solo, así un error en una página no deja
 * trabada la navegación a las demás.
 */
export function ErrorBoundary({ copy, homeHref, children }: ErrorBoundaryProps) {
  const pathname = usePathname();

  return (
    <Boundary resetKey={pathname} copy={copy} homeHref={homeHref}>
      {children}
    </Boundary>
  );
}

type BoundaryProps = ErrorBoundaryProps & { resetKey: string };
type BoundaryState = { failed: boolean };

class Boundary extends Component<BoundaryProps, BoundaryState> {
  override state: BoundaryState = { failed: false };

  static getDerivedStateFromError(error: unknown): BoundaryState {
    // `notFound()` y `redirect()` viajan como errores, pero son de Next: se los devolvemos.
    unstable_rethrow(error);
    return { failed: true };
  }

  override componentDidCatch(error: unknown) {
    // Un deploy viejo se arregla recargando: se hace sola, una vez.
    if (isStaleDeployError(error)) reloadOnce();
  }

  override componentDidUpdate(previous: BoundaryProps) {
    if (this.state.failed && previous.resetKey !== this.props.resetKey) {
      this.setState({ failed: false });
    }
  }

  override render() {
    if (!this.state.failed) return this.props.children;
    return <ErrorFallback copy={this.props.copy} homeHref={this.props.homeHref} />;
  }
}

'use client';

import { useEffect } from 'react';

/**
 * Mientras haya cambios sin guardar, avisa antes de cerrar o recargar la
 * pestaña (`beforeunload`) y antes de seguir un link interno.
 *
 * Los links de Next navegan sin recargar, así que `beforeunload` no los ve:
 * el clic se intercepta en la fase de captura, antes de que llegue al `<Link>`.
 */
export function useUnsavedChangesGuard(isDirty: boolean, message: string) {
  useEffect(() => {
    if (!isDirty) return;

    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      // why: Chrome todavía pide `returnValue` para mostrar el aviso.
      event.returnValue = '';
    };

    const onClick = (event: MouseEvent) => {
      const opensElsewhere =
        event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
      if (event.defaultPrevented || opensElsewhere) return;

      const anchor = (event.target as Element | null)?.closest('a[href]');
      if (!(anchor instanceof HTMLAnchorElement) || anchor.target === '_blank') return;

      const url = new URL(anchor.href, window.location.href);
      // Otro sitio: lo cubre `beforeunload`.
      if (url.origin !== window.location.origin) return;

      if (!window.confirm(message)) {
        event.preventDefault();
        event.stopPropagation();
      }
    };

    window.addEventListener('beforeunload', onBeforeUnload);
    document.addEventListener('click', onClick, true);

    return () => {
      window.removeEventListener('beforeunload', onBeforeUnload);
      document.removeEventListener('click', onClick, true);
    };
  }, [isDirty, message]);
}

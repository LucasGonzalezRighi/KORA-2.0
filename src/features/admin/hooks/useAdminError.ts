'use client';

import { useRouter } from 'next/navigation';
import { useCallback } from 'react';
import { toast } from 'sonner';

import { adminCopy } from '@/i18n/dictionaries/admin';

import { recoveryFor } from '../model/editorState';
import { AdminApiError } from '../services/adminApi';

const MESSAGES: Record<string, string> = adminCopy.errors;

/** El mensaje para mostrar de un código del BFF. */
export function errorMessage(code: string): string {
  return MESSAGES[code] ?? adminCopy.errors.generic;
}

export const errorCode = (error: unknown) =>
  error instanceof AdminApiError ? error.code : 'NETWORK';

/**
 * Reacción común a un error del BFF: un toast con el mensaje y, si la sesión
 * venció o falta cambiar la contraseña, a la página que corresponde.
 *
 * Con `keepPage` (el editor) no se sale de la página: un toast que no se
 * cierra solo ofrece resolverlo en otra pestaña, y lo escrito queda.
 */
export function useAdminError({ keepPage = false }: { keepPage?: boolean } = {}) {
  const router = useRouter();

  return useCallback(
    (error: unknown) => {
      const code = errorCode(error);
      const recovery = recoveryFor(code, { keepPage });

      if (recovery?.how === 'newTab') {
        const copy = adminCopy.editor.sessionLost;
        toast.error(code === 'UNAUTHORIZED' ? copy.expired : copy.passwordChange, {
          duration: Infinity,
          action: {
            label: copy.action,
            onClick: () => window.open(recovery.url, '_blank', 'noopener'),
          },
        });
        return;
      }

      toast.error(errorMessage(code));
      if (recovery) router.replace(recovery.url);
    },
    [router, keepPage],
  );
}

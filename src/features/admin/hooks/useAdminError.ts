'use client';

import { useRouter } from 'next/navigation';
import { useCallback } from 'react';
import { toast } from 'sonner';

import { ROUTES_ADMIN } from '@/constants/routes.admin';
import { adminCopy } from '@/i18n/dictionaries/admin';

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
 */
export function useAdminError() {
  const router = useRouter();

  return useCallback(
    (error: unknown) => {
      const code = errorCode(error);
      toast.error(errorMessage(code));

      if (code === 'UNAUTHORIZED') router.replace(ROUTES_ADMIN.login);
      if (code === 'PASSWORD_CHANGE_REQUIRED') router.replace(ROUTES_ADMIN.password);
    },
    [router],
  );
}

'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { Button } from '@/components/atoms/Button';
import { ROUTES_ADMIN } from '@/constants/routes.admin';

import { useAdminError } from '../../hooks/useAdminError';
import { adminApi } from '../../services/adminApi';

export function LogoutButton({ label }: { label: string }) {
  const router = useRouter();
  const onError = useAdminError();
  const [busy, setBusy] = useState(false);

  const logout = async () => {
    setBusy(true);
    try {
      await adminApi.logout();
      router.replace(ROUTES_ADMIN.login);
      router.refresh();
    } catch (error) {
      onError(error);
      setBusy(false);
    }
  };

  return (
    <Button size="sm" onClick={logout} disabled={busy}>
      {label}
    </Button>
  );
}

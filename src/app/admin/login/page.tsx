import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

import { ROUTES_ADMIN } from '@/constants/routes.admin';
import { AuthCard, LoginForm, SetupNotice } from '@/features/admin';
import { adminCopy } from '@/i18n/dictionaries/admin';
import { getCurrentUser } from '@/server/auth/current-user';
import { readSessionSecret } from '@/server/auth/session';
import { getDb } from '@/server/db/client';

export const metadata: Metadata = { title: adminCopy.login.title };

export default async function LoginPage() {
  if (!getDb()) return <SetupNotice {...adminCopy.setup.dbMissing} />;
  if (!readSessionSecret()) return <SetupNotice {...adminCopy.setup.sessionMissing} />;

  const user = await getCurrentUser();
  if (user) redirect(user.mustChangePassword ? ROUTES_ADMIN.password : ROUTES_ADMIN.home);

  return (
    <AuthCard title={adminCopy.login.title}>
      <LoginForm />
    </AuthCard>
  );
}

import type { Metadata } from 'next';

import { ChangePasswordForm } from '@/features/admin';
import { adminCopy } from '@/i18n/dictionaries/admin';
import { requireUser } from '@/server/auth/current-user';

export const metadata: Metadata = { title: adminCopy.password.title };

export default async function ChangePasswordPage() {
  const user = await requireUser({ allowPasswordChange: true });

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-6">
      <h1 className="text-2xl font-medium">{adminCopy.password.title}</h1>
      <div className="rounded-card border border-hairline bg-surface p-6 sm:p-8">
        <ChangePasswordForm mustChange={user.mustChangePassword} />
      </div>
    </div>
  );
}

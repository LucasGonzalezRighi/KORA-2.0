import { PanelHeader, SetupNotice } from '@/features/admin';
import { adminCopy } from '@/i18n/dictionaries/admin';
import { requireUser } from '@/server/auth/current-user';
import { getDb } from '@/server/db/client';

/**
 * Lo que está detrás del login. Cada página vuelve a pedir la sesión con sus
 * propias reglas (la de cambiar la contraseña admite la temporal).
 */
export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  if (!getDb()) return <SetupNotice {...adminCopy.setup.dbMissing} />;

  const user = await requireUser({ allowPasswordChange: true });

  return (
    <>
      <PanelHeader userName={user.name} />
      <main className="mx-auto w-full max-w-container px-4 py-8 sm:px-6">{children}</main>
    </>
  );
}

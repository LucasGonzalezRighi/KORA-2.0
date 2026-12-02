import { ExternalLink } from 'lucide-react';
import Link from 'next/link';

// Directo del archivo: el barrel también trae el Logo animado (GSAP), que el panel no usa.
import { KoraWordmark } from '@/components/atoms/Logo/KoraWordmark';
import { ROUTES_ADMIN } from '@/constants/routes.admin';
import { ROUTES_APP } from '@/constants/routes.app';
import { DEFAULT_LOCALE } from '@/i18n/config';
import { adminCopy } from '@/i18n/dictionaries/admin';

import { LogoutButton } from './LogoutButton';

const copy = adminCopy.header;

const LINK =
  'text-sm text-body underline-offset-4 transition-colors hover:text-heading hover:underline';

export function PanelHeader({ userName }: { userName: string }) {
  return (
    <header className="border-b border-hairline bg-surface">
      <div className="mx-auto flex w-full max-w-container flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-4 sm:px-6">
        <Link href={ROUTES_ADMIN.home} className="flex items-center gap-3">
          <KoraWordmark className="h-6 w-auto" />
          <span className="text-sm text-muted">{adminCopy.brand}</span>
        </Link>

        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a
            href={ROUTES_APP.blog(DEFAULT_LOCALE)}
            target="_blank"
            rel="noreferrer"
            className={`${LINK} inline-flex items-center gap-1`}
          >
            {copy.viewSite}
            <ExternalLink aria-hidden className="size-3.5" />
          </a>
          <Link href={ROUTES_ADMIN.password} className={LINK}>
            {copy.changePassword}
          </Link>
          <span className="text-sm text-muted">{userName}</span>
          <LogoutButton label={copy.logout} />
        </nav>
      </div>
    </header>
  );
}

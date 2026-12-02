import { adminCopy } from '@/i18n/dictionaries/admin';
import { cn } from '@/utils/cn';

import type { PostStatusView } from '../../types';

const STYLES: Record<PostStatusView, string> = {
  draft: 'border-hairline bg-canvas text-muted',
  published: 'border-tile-cool bg-tile-cool text-steel',
  'published-with-changes': 'border-accent-soft bg-accent-wash text-accent',
};

/** Estado de una nota, como en la tabla del diseño (§5.3). */
export function StatusBadge({ status, className }: { status: PostStatusView; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex w-fit items-center whitespace-nowrap rounded-pill border px-2.5 py-0.5 text-xs font-medium',
        STYLES[status],
        className,
      )}
    >
      {adminCopy.status[status]}
    </span>
  );
}

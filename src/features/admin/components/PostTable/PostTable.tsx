import Link from 'next/link';

import { ROUTES_ADMIN } from '@/constants/routes.admin';
import type { CategoryId } from '@/features/blog/data/categories';
import { adminCopy } from '@/i18n/dictionaries/admin';

import { formatDay, formatMoment } from '../../model/dates';
import { format } from '../../model/format';
import type { AdminPostSummary } from '../../types';
import { FeatureToggle } from '../FeatureToggle/FeatureToggle';
import { StatusBadge } from '../StatusBadge/StatusBadge';

const copy = adminCopy.list;

/**
 * Las notas, la última editada arriba. En pantallas chicas cada nota es una
 * tarjeta; desde `md`, una fila con las columnas del diseño (§5.4).
 */
export function PostTable({
  posts,
  categories,
}: {
  posts: readonly AdminPostSummary[];
  categories: Record<CategoryId, string>;
}) {
  if (posts.length === 0) {
    return (
      <p className="rounded-card border border-dashed border-hairline bg-surface px-6 py-10 text-center text-body">
        {copy.empty}
      </p>
    );
  }

  return (
    <div className="overflow-hidden rounded-card border border-hairline bg-surface">
      <div
        aria-hidden
        className="hidden grid-cols-[3rem_minmax(0,1fr)_10rem_13rem_7rem_9rem] gap-4 border-b border-hairline px-4 py-3 text-xs font-medium uppercase tracking-wide text-muted md:grid"
      >
        <span>★</span>
        <span>{copy.columns.title}</span>
        <span>{copy.columns.category}</span>
        <span>{copy.columns.status}</span>
        <span>{copy.columns.date}</span>
        <span>{copy.columns.updated}</span>
      </div>

      <ul className="divide-y divide-hairline-soft">
        {posts.map((post) => (
          <li
            key={post.id}
            className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-x-3 gap-y-1 px-4 py-3 md:grid-cols-[3rem_minmax(0,1fr)_10rem_13rem_7rem_9rem] md:gap-4"
          >
            <div className="row-span-3 self-start md:row-span-1 md:self-center">
              <FeatureToggle
                postId={post.id}
                featured={post.featured}
                published={post.statusView !== 'draft'}
              />
            </div>

            <Link
              href={ROUTES_ADMIN.post(post.id)}
              className="min-w-0 truncate font-medium text-heading underline-offset-4 hover:underline"
            >
              {post.titleEs.trim() || copy.untitled}
            </Link>

            <span className="text-sm text-body">{categories[post.category]}</span>

            <StatusBadge status={post.statusView} />

            <span className="hidden text-sm text-body md:inline">
              {post.publishedAt ? formatDay(post.publishedAt) : copy.noDate}
            </span>

            <span className="col-start-2 text-xs text-muted md:col-start-auto">
              {formatMoment(post.updatedAt)}
              {post.updatedByName ? ` · ${format(copy.by, { name: post.updatedByName })}` : null}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

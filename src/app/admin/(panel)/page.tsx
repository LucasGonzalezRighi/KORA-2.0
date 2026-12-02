import type { Metadata } from 'next';

import { NewPostButton, PostTable } from '@/features/admin';
import { getDictionary } from '@/i18n';
import { adminCopy } from '@/i18n/dictionaries/admin';
import { requireUser } from '@/server/auth/current-user';
import { getDb } from '@/server/db/client';
import { listPostsForAdmin } from '@/server/posts/repository';

export const metadata: Metadata = { title: adminCopy.list.title };

export default async function PostsPage() {
  await requireUser();
  const db = getDb();
  // Sin base, el layout ya muestra qué falta.
  if (!db) return null;

  const posts = await listPostsForAdmin(db);
  const { categories } = getDictionary('es').blogPage;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-medium">{adminCopy.list.title}</h1>
        <NewPostButton />
      </div>
      <PostTable posts={posts} categories={categories} />
    </div>
  );
}

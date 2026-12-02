import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { PostEditor, type EditorVocabulary } from '@/features/admin';
import { getDictionary } from '@/i18n';
import { adminCopy } from '@/i18n/dictionaries/admin';
import { requireUser } from '@/server/auth/current-user';
import { getDb } from '@/server/db/client';
import { getPostById, toAdminPostDetail } from '@/server/posts/repository';

type EditPostParams = Promise<{ id: string }>;

async function loadPost(id: string) {
  const db = getDb();
  return db ? getPostById(db, id) : null;
}

export async function generateMetadata({ params }: { params: EditPostParams }): Promise<Metadata> {
  const post = await loadPost((await params).id);
  return { title: post?.draft.title.es.trim() || adminCopy.list.untitled };
}

export default async function EditPostPage({ params }: { params: EditPostParams }) {
  await requireUser();

  const post = await loadPost((await params).id);
  if (!post) notFound();

  const { categories, relevance } = getDictionary('es').blogPage;
  const vocabulary: EditorVocabulary = { categories, relevance };

  return (
    <div className="mx-auto w-full max-w-narrow">
      <PostEditor key={post.id} initial={toAdminPostDetail(post)} vocabulary={vocabulary} />
    </div>
  );
}

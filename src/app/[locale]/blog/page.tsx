import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ROUTES_APP } from '@/constants/routes.app';
import { BlogIndex } from '@/features/blog';
import { getDictionary, isLocale } from '@/i18n';
import { pageMetadata } from '@/lib/seo';
import { getPublishedPosts } from '@/server/posts/queries';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const { meta } = getDictionary(locale).blogPage;

  return {
    title: meta.title,
    ...pageMetadata({ locale, route: ROUTES_APP.blog, ...meta }),
  };
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <BlogIndex
      locale={locale}
      dict={getDictionary(locale)}
      posts={await getPublishedPosts(locale)}
    />
  );
}

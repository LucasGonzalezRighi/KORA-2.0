import type { Metadata } from 'next';
import { draftMode } from 'next/headers';
import { notFound } from 'next/navigation';

import { ROUTES_API } from '@/constants/routes.api';
import { ROUTES_APP } from '@/constants/routes.app';
import { BlogArticle, PreviewBanner, type BlogPost } from '@/features/blog';
import { getDictionary, isLocale, type Locale } from '@/i18n';
import { adminCopy } from '@/i18n/dictionaries/admin';
import { pageMetadata } from '@/lib/seo';
import { getCurrentUser } from '@/server/auth/current-user';
import { getDraftPost, getPublishedPost, getPublishedSlugs } from '@/server/posts/queries';

type ArticleParams = Promise<{ locale: string; slug: string }>;

/**
 * Una nota publicada después del build se renderiza en el primer pedido y
 * queda cacheada. Un slug que no está publicado da 404.
 */
export const dynamicParams = true;

/** Prerenderiza cada nota publicada; el layout ya multiplica por idioma. */
export async function generateStaticParams() {
  return (await getPublishedSlugs()).map((slug) => ({ slug }));
}

/**
 * La nota publicada, o el borrador si se abrió la vista previa desde el panel
 * con la sesión iniciada.
 *
 * `getCurrentUser` lee cookies, y eso vuelve dinámica la página: por eso se
 * llama solo con Draft Mode activo. El resto de las visitas sigue estático.
 */
async function loadPost(
  locale: Locale,
  slug: string,
): Promise<{ post: BlogPost | null; isPreview: boolean }> {
  const { isEnabled } = await draftMode();

  if (isEnabled && (await getCurrentUser())) {
    return { post: await getDraftPost(locale, slug), isPreview: true };
  }

  return { post: await getPublishedPost(locale, slug), isPreview: false };
}

export async function generateMetadata({ params }: { params: ArticleParams }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};

  const { post } = await loadPost(locale, slug);
  if (!post) return {};

  return {
    title: post.copy.title,
    ...pageMetadata({
      locale,
      route: (code) => ROUTES_APP.blogPost(code, slug),
      title: post.copy.title,
      description: post.copy.excerpt,
      type: 'article',
    }),
  };
}

export default async function BlogArticlePage({ params }: { params: ArticleParams }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const { post, isPreview } = await loadPost(locale, slug);
  if (!post) notFound();

  return (
    <>
      <BlogArticle locale={locale} post={post} dict={getDictionary(locale)} />
      {isPreview ? (
        <PreviewBanner
          label={adminCopy.preview.label}
          exitLabel={adminCopy.preview.exit}
          exitHref={ROUTES_API.admin.previewExit}
        />
      ) : null}
    </>
  );
}

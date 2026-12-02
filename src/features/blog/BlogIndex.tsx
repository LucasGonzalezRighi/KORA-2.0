import type { Dictionary, Locale } from '@/i18n';

import { BLOG_ROOT_CLASSES } from './blog.styles';
import { BlogHero } from './components/BlogHero/BlogHero';
import { FeaturedPost } from './components/FeaturedPost/FeaturedPost';
import { NewsletterBlock } from './components/Newsletter/NewsletterBlock';
import { PostArchive } from './components/PostArchive/PostArchive';
import { getFeaturedPost, getUsedCategories } from './data/posts';
import type { BlogPost } from './types';

/**
 * Portada del blog (`/[locale]/blog`), en el orden del diseño "Blog kora.":
 * apertura, nota destacada, archivo filtrable y newsletter.
 *
 * Recibe las notas publicadas, ya resueltas para el idioma.
 */
export function BlogIndex({
  locale,
  dict,
  posts,
}: {
  locale: Locale;
  dict: Dictionary;
  posts: readonly BlogPost[];
}) {
  const featured = getFeaturedPost(posts);

  return (
    <div className={BLOG_ROOT_CLASSES}>
      <BlogHero dict={dict.blogPage.hero} />

      {featured ? <FeaturedPost locale={locale} post={featured} dict={dict.blogPage} /> : null}

      <PostArchive
        locale={locale}
        posts={posts}
        categories={getUsedCategories(posts)}
        dict={dict.blogPage}
      />

      <NewsletterBlock dict={dict.blogPage.newsletter} messages={dict.newsletter} />
    </div>
  );
}

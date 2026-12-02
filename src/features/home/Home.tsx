import type { BlogPost } from '@/features/blog';
import { ContactSection } from '@/features/contact';
import type { Dictionary, Locale } from '@/i18n';

import { BlogSection } from './components/BlogSection';
import { Comparison } from './components/Comparison';
import { Faqs } from './components/Faqs';
import { Hero } from './components/Hero';
import { Method } from './components/Method';
import { NextStep } from './components/NextStep';
import { Solutions } from './components/Solutions';
import { WhyKora } from './components/WhyKora';

/**
 * Composición de la landing, en el orden del diseño de Figma (frame `TIPO 5`).
 *
 * Cada sección recibe solo su porción del diccionario — así ninguna puede
 * leer texto que no le corresponde, y el tipo dice exactamente qué usa.
 */
export function Home({
  locale,
  dict,
  posts,
}: {
  locale: Locale;
  dict: Dictionary;
  /** Las notas publicadas, para la vista previa del blog. */
  posts: readonly BlogPost[];
}) {
  return (
    <>
      <Hero dict={dict.hero} />
      <WhyKora dict={dict.whyKora} />
      <Method dict={dict.method} />
      <Solutions dict={dict.solutions} />
      <NextStep dict={dict.nextStep} />
      <Comparison dict={dict.comparison} />
      <BlogSection
        locale={locale}
        dict={dict.blog}
        newsletterDict={dict.newsletter}
        posts={posts}
        categoriesDict={dict.blogPage.categories}
      />
      <Faqs dict={dict.faqs} />
      <ContactSection dict={dict.contact} />
    </>
  );
}

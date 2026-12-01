import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ROUTES_APP } from '@/constants/routes.app';
import { About } from '@/features/about';
import { getDictionary, isLocale } from '@/i18n';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const { meta } = getDictionary(locale).about;

  return {
    title: meta.title,
    ...pageMetadata({ locale, route: ROUTES_APP.nosotras, ...meta }),
  };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <About locale={locale} dict={getDictionary(locale)} />;
}

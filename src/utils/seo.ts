import type { Metadata } from 'next';
import { routing } from '@/i18n/routing';

const ogLocales: Record<string, string> = { en: 'en_US', ar: 'ar_AR' };

type Args = {
  locale: string;
  siteName: string;
  title: string;
  description: string;
  path?: string; // e.g. '/about', empty for the home page
  isHome?: boolean;
  locales?: readonly string[];
  article?: { publishedTime: string; image?: string };
};

export function buildMetadata({
  locale,
  siteName,
  title,
  description,
  path = '',
  isHome = false,
  locales = routing.locales,
  article,
}: Args): Metadata {
  const fullTitle = isHome
    ? `${siteName} | ${title}`
    : `${title} | ${siteName}`;
  const defaultLocale = locales.includes(routing.defaultLocale)
    ? routing.defaultLocale
    : locales[0];

  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: {
        ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}${path}`])),
        'x-default': `/${defaultLocale}${path}`,
      },
    },
    openGraph: {
      siteName,
      title: fullTitle,
      description,
      url: `/${locale}${path}`,
      locale: ogLocales[locale],
      alternateLocale: locales
        .filter((l) => l !== locale)
        .map((l) => ogLocales[l]),
      images: [article?.image ?? `/${locale}/opengrapth-image`],
      ...(article
        ? {
            type: 'article',
            publishedTime: article.publishedTime,
          }
        : { type: 'website' }),
    },
  };
}

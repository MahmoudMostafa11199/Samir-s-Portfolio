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
};

export function buildMetadata({
  locale,
  siteName,
  title,
  description,
  path = '',
  isHome = false,
}: Args): Metadata {
  const fullTitle = isHome
    ? `${siteName} | ${title}`
    : `${title} | ${siteName}`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: {
        ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}${path}`])),
        'x-default': `/${routing.defaultLocale}${path}`,
      },
    },
    openGraph: {
      type: 'website',
      siteName,
      title: fullTitle,
      description,
      url: `/${locale}${path}`,
      locale: ogLocales[locale],
      alternateLocale: routing.locales
        .filter((l) => l !== locale)
        .map((l) => ogLocales[l]),
    },
  };
}

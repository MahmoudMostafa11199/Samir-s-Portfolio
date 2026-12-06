import { routing } from '@/i18n/routing';
import { placeholderCases, placeholderPosts, siteUrl } from '@/utils/constants';
import { serviceSlugs } from '@/utils/services';
import type { MetadataRoute } from 'next';

const paths = [
  '',
  '/caseStudies',
  '/blog',
  '/about',
  '/contact',
  ...serviceSlugs.map(({ slug }) => `/services/${slug}`),
  ...placeholderCases.map(({ slug }) => `/caseStudies/${slug}`),
  ...placeholderPosts.map(({ slug }) => `/blog/${slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      alternates: {
        languages: {
          ...Object.fromEntries(
            routing.locales.map((l) => [l, `${siteUrl}/${l}${path}`]),
          ),
          'x-default': `${siteUrl}/${routing.defaultLocale}${path}`,
        },
      },
    })),
  );
}

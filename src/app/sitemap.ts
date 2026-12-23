import { routing } from '@/i18n/routing';
import { getPosts } from '@/libs/apiBlogs';
import { getCaseStudies } from '@/libs/apiCaseStudies';
import { BLOG_LOCALES, SITE_URL } from '@/utils/constants';
import { serviceSlugs } from '@/utils/services';
import type { MetadataRoute } from 'next';

export const revalidate = 43200;

function localized(path: string): MetadataRoute.Sitemap {
  const languages = {
    ...Object.fromEntries(
      routing.locales.map((l) => [l, `${SITE_URL}/${l}${path}`]),
    ),
    'x-default': `${SITE_URL}/${routing.defaultLocale}${path}`,
  };

  return routing.locales.map((locale) => ({
    url: `${SITE_URL}/${locale}${path}`,
    alternates: { languages },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ data: cases }, { posts }] = await Promise.all([
    getCaseStudies('ar'),
    getPosts('ar'),
  ]);

  const paths = [
    '',
    '/about',
    '/caseStudies',
    '/contact',
    ...serviceSlugs.map(({ slug }) => `/services/${slug}`),
    ...cases.map(({ slug }) => `/caseStudies/${slug}`),
  ];

  const blog = ['/blog', ...posts.map(({ slug }) => `/blog/${slug}`)].flatMap(
    (path) =>
      BLOG_LOCALES.map((locale) => ({ url: `${SITE_URL}/${locale}${path}` })),
  );

  return [...paths.flatMap(localized), ...blog];
}

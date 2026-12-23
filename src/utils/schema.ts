import { Setting } from '@/types/setting';
import { SITE_URL } from './constants';
import { Locale } from '@/types/types';

//
export function buildPersonSchema(locale: Locale, settings: Setting | null) {
  const ar = locale === 'ar';

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: settings?.name || (ar ? 'سمير مصطفى' : 'Samir Mustafa'),
    jobTitle: settings?.headline || (ar ? 'أخصائي SEO' : 'SEO Specialist'),
    url: `${SITE_URL}/${locale}`,
    image: settings?.photoUrl || `${SITE_URL}/images/samir.webp`,
    worksFor: {
      '@type': 'Organization',
      name: 'Vitrin Clinic',
    },
    sameAs: [
      settings?.linkedin || 'https://www.linkedin.com/in/samirmustafa10',
      settings?.other || 'https://www.instagram.com/samirmustafa59',
    ],
  };
}

//
export function buildProfileSchema(locale: Locale, settings: Setting | null) {
  const { '@context': context, ...person } = buildPersonSchema(
    locale,
    settings,
  );

  return {
    '@context': context,
    '@type': 'ProfilePage',
    mainEntity: { ...person, url: `${SITE_URL}/${locale}/about` },
  };
}

//
export function buildArticleSchema(
  locale: Locale,
  post: {
    slug: string;
    title: string;
    excerpt: string;
    published_at: string;
    cover?: string;
  },
  image?: string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.published_at,
    inLanguage: locale,
    mainEntityOfPage: `${SITE_URL}/${locale}/blog/${post.slug}`,
    ...(image && { image }),
    author: {
      '@type': 'Person',
      name: locale === 'ar' ? 'سمير مصطفى' : 'Samir Mustafa',
      url: `${SITE_URL}/${locale}/about`,
    },
  };
}

//
export function buildCaseStudySchema(
  locale: Locale,
  item: { slug: string; title: string; summary?: string; context?: string },
  image?: string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: item.title,
    description: item.context || item.summary,
    inLanguage: locale,
    mainEntityOfPage: `${SITE_URL}/${locale}/caseStudies/${item.slug}`,
    ...(image && { image }),
    author: {
      '@type': 'Person',
      name: locale === 'ar' ? 'سمير مصطفى' : 'Samir Mustafa',
      url: `${SITE_URL}/${locale}/about`,
    },
  };
}

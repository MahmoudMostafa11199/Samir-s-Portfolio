import BlogHeader from '@/components/blog/BlogHeader';
import ContactBand from '@/components/layout/ContactBand';
import NextLink from '@/components/ui/NextLink';
import Placeholder from '@/components/ui/Placeholder';
import { routing } from '@/i18n/routing';
import { placeholderPosts } from '@/utils/constants';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';

//
export const revalidate = 86400;

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    placeholderPosts.map(({ slug }) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = placeholderPosts.find((p) => p.slug === slug);

  return post ? { title: post.title, description: post.excerpt } : {};
}

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const index = placeholderPosts.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const post = placeholderPosts[index];
  const next = placeholderPosts[(index + 1) % placeholderPosts.length];

  const t = await getTranslations('Blog');

  return (
    <>
      {/* Header */}
      <BlogHeader post={post} />

      {/* Cover */}
      <div className="container">
        <Placeholder label={t('cover')} />
      </div>

      {/* Body (placeholder, will come from Firebase later) */}
      <article className="container py-20 md:py-26">
        <div className="mx-auto max-w-180 space-y-6 text-[17px] leading-8 text-muted">
          <p>{t('paragraph')}</p>
          <p>{t('paragraph')}</p>

          <h2 className="pt-6 text-2xl leading-8 font-semibold text-ink">
            {t('sectionHeading')}
          </h2>

          <p>{t('paragraph')}</p>
          <p>{t('paragraph')}</p>
        </div>
      </article>

      {/* Next article */}
      <div className="container pb-20 md:pb-28">
        <NextLink
          href={`/blog/${next.slug}`}
          title={next.title}
          eyebrow={t('nextEyebrow')}
        />
      </div>

      <ContactBand />
    </>
  );
}

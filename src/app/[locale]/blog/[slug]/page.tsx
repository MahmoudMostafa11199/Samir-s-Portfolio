import BlogHeader from '@/components/blog/BlogHeader';
import ParagraphSection from '@/components/blog/ParagraphSection';
import ReadingProgress from '@/components/blog/ReadingProgress';
import ContactBand from '@/components/layout/ContactBand';
import NextLink from '@/components/ui/NextLink';
import { routing } from '@/i18n/routing';
import { getPosts } from '@/libs/apiBlogs';
import { Locale } from '@/types/types';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Image from 'next/image';
import { notFound } from 'next/navigation';

//
export const revalidate = 86400;

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export async function generateStaticParams() {
  const params = await Promise.all(
    routing.locales.map(async (locale) => {
      const { posts } = await getPosts(locale);

      return posts.map(({ slug }) => ({ locale, slug }));
    }),
  );

  return params.flat();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const { posts } = await getPosts(locale);
  const post = posts.find((p) => p.slug === slug);

  return post ? { title: post.title, description: post.excerpt } : {};
}

export default async function BlogPostPage({ params }: Props) {
  const t = await getTranslations('Blog');
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const { posts } = await getPosts(locale);

  const index = posts.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const post = posts[index];
  const next = posts[(index + 1) % posts.length];

  return (
    <>
      {/* Header */}
      <ReadingProgress />

      <BlogHeader post={post} />

      {/* Cover */}
      {post.cover && (
        <div className="container mb-8">
          <Image
            src={post.cover}
            alt={post.slug}
            width={1920}
            height={900}
            quality={90}
            sizes="100vw"
            className="h-auto w-full rounded-xl border border-line"
          />
        </div>
      )}

      {/* Body (placeholder, will come from Firebase later) */}
      <div className="container py-10 md:py-16">
        <ParagraphSection content={post.content} />

        {/* Next article */}
        {posts.length > 1 && (
          <NextLink
            href={`/blog/${next.slug}`}
            title={next.title}
            eyebrow={t('nextEyebrow')}
          />
        )}
      </div>

      <ContactBand />
    </>
  );
}

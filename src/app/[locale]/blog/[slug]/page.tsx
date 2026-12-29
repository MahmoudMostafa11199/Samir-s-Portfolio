import BlogHeader from '@/components/blog/BlogHeader';
import ParagraphSection from '@/components/blog/ParagraphSection';
import ReadingProgress from '@/components/blog/ReadingProgress';
import ContactBand from '@/components/layout/ContactBand';
import JsonLd from '@/components/seo/JsonLd';
import NextLink from '@/components/ui/NextLink';
import { Reveal } from '@/components/ui/Reveal';
import { getPosts } from '@/libs/apiBlogs';
import { Locale } from '@/types/types';
import { BLOG_LOCALES } from '@/utils/constants';
import { getImageUrl } from '@/utils/helpers';
import { buildArticleSchema } from '@/utils/schema';
import { buildMetadata } from '@/utils/seo';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Image from 'next/image';
import { notFound } from 'next/navigation';

//
export const revalidate = 86400;

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export async function generateStaticParams() {
  const params = await Promise.all(
    BLOG_LOCALES.map(async (locale) => {
      const { posts } = await getPosts(locale as Locale);

      return posts.map(({ slug }) => ({ locale, slug }));
    }),
  );

  return params.flat();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: 'Meta' });

  const { posts } = await getPosts(locale);
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};

  return buildMetadata({
    locale,
    siteName: t('siteName'),
    title: post.title,
    description: post.excerpt,
    path: `/blog/${slug}`,
    locales: BLOG_LOCALES,
    article: {
      publishedTime: post.published_at,
      image: post.cover ? getImageUrl(post.cover)! : undefined,
    },
  });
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

  const jsonLd = buildArticleSchema(
    locale,
    post,
    post.cover ? getImageUrl(post.cover)! : undefined,
  );

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* Header */}
      <ReadingProgress />

      <BlogHeader post={post} />

      {/* Cover */}
      {post.cover && (
        <div className="container mb-8">
          <Image
            src={getImageUrl(post.cover)!}
            alt={post.title}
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
          <Reveal>
            <NextLink
              href={`/blog/${next.slug}`}
              title={next.title}
              eyebrow={t('nextEyebrow')}
            />
          </Reveal>
        )}
      </div>

      <ContactBand />
    </>
  );
}

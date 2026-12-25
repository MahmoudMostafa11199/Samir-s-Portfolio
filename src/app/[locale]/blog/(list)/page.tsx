import BlogList from '@/components/blog/BlogList';
import EmptyState from '@/components/ui/EmptyState';
import Pagination from '@/components/ui/Pagination';
import { getPosts, getPostsCount } from '@/libs/apiBlogs';
import { Locale } from '@/types/types';
import { BLOG_LOCALES, PAGE_SIZE } from '@/utils/constants';
import { getPage, redirectInvalidPage } from '@/utils/helpers';
import { buildMetadata } from '@/utils/seo';
import { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

//
export const revalidate = 43200;

type Props = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ page?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Meta' });
  const tNav = await getTranslations({ locale, namespace: 'Nav' });

  return buildMetadata({
    locale,
    siteName: t('siteName'),
    title: tNav('blog'),
    description: t('blogDescription'),
    path: '/blog',
    locales: BLOG_LOCALES,
  });
}

export default async function BlogPage({ params, searchParams }: Props) {
  const { page } = await searchParams;
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Blog');

  const total = await getPostsCount();
  const { currentPage, totalPages } = getPage(page, total, PAGE_SIZE);

  redirectInvalidPage(page, currentPage, '/blog', locale);

  const { posts, count } = await getPosts(locale, currentPage);

  if (!count) {
    return (
      <section className="container py-10">
        <EmptyState title={t('emptyAll.title')} body={t('emptyAll.body')} />
      </section>
    );
  }

  return (
    <section className="container pt-12 pb-20 md:pt-16 md:pb-28">
      <BlogList posts={posts} />

      {count > PAGE_SIZE && (
        <Pagination currentPage={currentPage} totalPages={totalPages} />
      )}
    </section>
  );
}

import BlogList from '@/components/blog/BlogList';
import Pagination from '@/components/ui/Pagination';
import { getPosts } from '@/libs/apiBlogs';
import { Locale } from '@/types/types';
import { PAGE_SIZE } from '@/utils/constants';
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
  });
}

export default async function BlogPage({ params, searchParams }: Props) {
  const { page } = await searchParams;
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Blog');

  const currentPage = Number(page) || 1;

  const { posts, count } = await getPosts(locale, currentPage);

  if (!count)
    return (
      <div className="container pb-16 text-center">
        <p className="text-lg font-semibold">{t('emptyAll.title')}</p>
        <p className="mt-2 text-sm text-muted">{t('emptyAll.body')}</p>
      </div>
    );

  const totalPages = Math.ceil(count / PAGE_SIZE);

  return (
    <section className="container pt-12 pb-20 md:pt-16 md:pb-28">
      <BlogList posts={posts} />

      {count > PAGE_SIZE && (
        <Pagination currentPage={currentPage} totalPages={totalPages} />
      )}
    </section>
  );
}

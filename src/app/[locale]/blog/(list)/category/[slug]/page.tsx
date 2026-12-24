import BlogList from '@/components/blog/BlogList';
import EmptyState from '@/components/ui/EmptyState';
import Pagination from '@/components/ui/Pagination';
import {
  getCategories,
  getPostsByCategoryId,
  getPostsCount,
} from '@/libs/apiBlogs';
import { Locale } from '@/types/types';
import { BLOG_LOCALES, PAGE_SIZE } from '@/utils/constants';
import { getPage } from '@/utils/helpers';
import { buildMetadata } from '@/utils/seo';
import { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';

export const revalidate = 43200;

type Props = {
  params: Promise<{ locale: Locale; slug: string }>;
  searchParams: Promise<{ page?: string }>;
};

export async function generateStaticParams() {
  const params = await Promise.all(
    BLOG_LOCALES.map(async (locale) => {
      const categories = await getCategories(locale as Locale).catch(() => []);

      return categories.map(({ slug }) => ({ locale, slug }));
    }),
  );

  return params.flat();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: 'Meta' });

  const categories = await getCategories(locale);
  const category = categories.find((c) => c.slug === slug);
  if (!category) return {};

  return buildMetadata({
    locale,
    siteName: t('siteName'),
    title: category.name || '',
    description: t('categoryDescription', { name: category.name! }),
    path: `/blog/category/${slug}`,
    locales: BLOG_LOCALES,
  });
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { locale, slug } = await params;
  const { page } = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations('Blog');

  const categories = await getCategories(locale);
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const total = await getPostsCount(category.id);
  const { currentPage, totalPages } = getPage(page, total, PAGE_SIZE);

  const { posts, count } = await getPostsByCategoryId(
    category.id,
    currentPage,
    locale,
  );

  if (!count) {
    return (
      <section className="container py-10">
        <EmptyState title={t('empty.title')} body={t('empty.body')} />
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

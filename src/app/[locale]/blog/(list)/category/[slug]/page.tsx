import BlogList from '@/components/blog/BlogList';
import Pagination from '@/components/ui/Pagination';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { getCategories, getPostsByCategoryId } from '@/libs/apiBlogs';
import { Locale } from '@/types/types';
import { PAGE_SIZE } from '@/utils/constants';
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
    routing.locales.map(async (locale) => {
      const categories = await getCategories(locale);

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

  const currentPage = Number(page) || 1;

  const { posts, count } = await getPostsByCategoryId(
    category.id,
    currentPage,
    locale,
  );

  if (!count)
    return (
      <div className="container pb-16 text-center">
        <p className="text-lg font-semibold">{t('empty.title')}</p>
        <p className="mt-2 text-sm text-muted">{t('empty.body')}</p>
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

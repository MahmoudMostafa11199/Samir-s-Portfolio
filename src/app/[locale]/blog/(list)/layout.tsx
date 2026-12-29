import CategoryFilter from '@/components/blog/CategoryFilter';
import ContactBand from '@/components/layout/ContactBand';
import { getCategories } from '@/libs/apiBlogs';
import { Locale } from '@/types/types';
import { BLOG_LOCALES } from '@/utils/constants';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { redirect } from 'next/navigation';
import { ReactNode } from 'react';

type Props = { children: ReactNode; params: Promise<{ locale: string }> };

export default async function BlogLayout({ children, params }: Props) {
  const t = await getTranslations('Blog');
  const { locale } = await params;
  setRequestLocale(locale);

  if (!BLOG_LOCALES.includes(locale)) redirect('/en');

  const categories = await getCategories(locale as Locale).catch(() => []);

  return (
    <>
      <section className="border-b border-divider">
        <div className="container pt-18 pb-12 md:pt-26 md:pb-16">
          <p className="eyebrow">{t('eyebrow')}</p>
          <h1 className="max-w-212.5 text-[38px] leading-11.25 font-semibold tracking-[-1.5px] md:text-5xl md:leading-13.5 rtl:tracking-normal">
            {t('title')}
          </h1>
          {/* <p className="mt-4.5 text-lg text-muted">{t('intro')}</p> */}
        </div>
      </section>

      {categories.length > 0 && <CategoryFilter categories={categories} />}

      {children}

      <ContactBand />
    </>
  );
}

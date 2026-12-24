import CaseList from '@/components/case-studies/CaseList';
import ContactBand from '@/components/layout/ContactBand';
import EmptyState from '@/components/ui/EmptyState';
import Pagination from '@/components/ui/Pagination';
import { redirect } from '@/i18n/navigation';
import { getCaseStudies, getCaseStudiesCount } from '@/libs/apiCaseStudies';
import { Locale } from '@/types/types';
import { PAGE_SIZE } from '@/utils/constants';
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
    title: tNav('caseStudies'),
    description: t('caseStudiesDescription'),
    path: '/caseStudies',
  });
}

export default async function CaseStudies({ params, searchParams }: Props) {
  const { page } = await searchParams;
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('CaseStudiesPage');

  const total = await getCaseStudiesCount();
  const { currentPage, totalPages } = getPage(page, total, PAGE_SIZE);

  redirectInvalidPage(page, currentPage, '/caseStudies', locale);

  const { data: caseStudies, count } = await getCaseStudies(
    locale,
    currentPage,
  );

  if (!count) {
    return (
      <>
        <section className="container py-16">
          <EmptyState title={t('empty.title')} body={t('empty.body')} />
        </section>

        <ContactBand />
      </>
    );
  }

  return (
    <>
      <section className="border-b border-divider">
        <div className="container pt-18 pb-12 md:pt-26 md:pb-16">
          <p className="eyebrow">{t('eyebrow')}</p>
          <h1 className="max-w-212.5 text-[38px] leading-11.25 font-semibold tracking-[-1.5px] md:text-5xl md:leading-13.5 rtl:tracking-normal">
            {t('title')}
          </h1>
          <p className="mt-4.5 text-lg text-muted">{t('intro')}</p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
            <span>{t('projects', { count })}</span>
            <span>{t('evidence')}</span>
          </div>
        </div>
      </section>

      <section className="container pt-12 pb-20 md:pt-16 md:pb-28">
        <CaseList cases={caseStudies} count={count} currentPage={currentPage} />

        {count > PAGE_SIZE && (
          <Pagination currentPage={currentPage} totalPages={totalPages} />
        )}
      </section>

      <ContactBand />
    </>
  );
}

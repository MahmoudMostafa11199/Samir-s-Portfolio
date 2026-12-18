import CaseList from '@/components/case-studies/CaseList';
import ContactBand from '@/components/shared/ContactBand';
import { buildMetadata } from '@/utils/seo';
import { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

//
export const revalidate = 43200;

type Props = { params: Promise<{ locale: string }> };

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

export default async function CaseStudies({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('CaseStudiesPage');

  return (
    <>
      <section className="border-b border-divider">
        <div className="container pt-18 pb-12 md:pt-26 md:pb-16">
          <p className="eyebrow">{t('eyebrow')}</p>
          <h1 className="max-w-212.5 text-[38px] leading-11.25 font-semibold tracking-[-1.5px] md:text-5xl md:leading-13.5 rtl:tracking-normal">
            {t('title')}
          </h1>
          <p className="mt-4.5 text-lg text-muted">{t('intro')}</p>
        </div>
      </section>

      <CaseList />

      <ContactBand />
    </>
  );
}

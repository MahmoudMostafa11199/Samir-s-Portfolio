import ApproachSection from '@/components/case-studies/ApproachSection';
import CaseHeader from '@/components/case-studies/CaseHeader';
import CaseMeta from '@/components/case-studies/CaseMeta';
import ChallengeSection from '@/components/case-studies/ChallengeSection';
import MetricsBand from '@/components/case-studies/MetricsBand';
import QuoteCard from '@/components/ui/QuoteCard';
import ResultsSection from '@/components/case-studies/ResultsSection';
import ContactBand from '@/components/shared/ContactBand';
import NextLink from '@/components/ui/NextLink';
import Placeholder from '@/components/ui/Placeholder';
import { routing } from '@/i18n/routing';
import { placeholderCases } from '@/utils/constants';
import { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';

//
export const revalidate = 43200;

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    placeholderCases.map(({ slug }) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = placeholderCases.find((c) => c.slug === slug);

  return item ? { title: item.title } : {};
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;

  setRequestLocale(locale);

  const index = placeholderCases.findIndex((c) => c.slug === slug);
  if (index === -1) notFound();

  const item = placeholderCases[index];
  const next = placeholderCases[(index + 1) % placeholderCases.length];

  const t = await getTranslations('CaseDetail');

  return (
    <>
      {/* Intro */}
      <CaseHeader item={item} />

      {/* Quick results */}
      <MetricsBand />

      {/* Meta */}
      <CaseMeta />

      {/* Hero screenshot */}
      <div className="container">
        <Placeholder label={t('heroScreenshot')} />
      </div>

      <div className="container flex flex-col gap-20 pt-20 pb-20 md:gap-26 md:pt-26 md:pb-28">
        {/* Challenge */}
        <ChallengeSection />

        {/* Approach */}
        <ApproachSection />

        {/* Results */}
        <ResultsSection />

        {/* Client quote */}
        <QuoteCard
          item={{
            id: item.slug,
            quote: '[Client quote]',
            author: '[Name]',
            role: '[Role]',
            company: '[Company]',
          }}
        />

        {/* Next case */}
        <NextLink
          href={`/caseStudies/${next.slug}`}
          title={next.title}
          eyebrow={t('next.eyebrow')}
        />
      </div>

      <ContactBand />
    </>
  );
}

import { getCaseStudies } from '@/libs/apiCaseStudies';
import { Locale } from '@/types/types';
import { ArrowRightIcon } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';
import CaseCard from '../case-studies/CaseCard';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';

export default async function CaseStudiesSection() {
  const t = await getTranslations('HomeSections');
  const locale = (await getLocale()) as Locale;

  const { data: cases, count } = await getCaseStudies(locale);

  if (!count) return null;

  return (
    <section className="container py-18 md:py-24">
      <div className="mb-10 flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow={t('caseStudiesEyebrow')}
          title={t('caseStudiesTitle')}
        />
        <Button
          to="/caseStudies"
          variant="text"
          className="min-h-0 px-0 hover:gap-3"
        >
          {t('allCaseStudies')}
          <ArrowRightIcon size={18} className="rtl:-scale-x-100" />
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4.5 md:grid-cols-3">
        {cases.slice(0, 3).map((item, i) => (
          <Reveal key={item.id} delay={(i % 3) * 0.1}>
            <CaseCard item={item} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

import { placeholderCases } from '@/utils/constants';
import { ArrowRightIcon } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import CaseCard from '../case-studies/CaseCard';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';

export default async function CaseStudiesSection() {
  const t = await getTranslations('HomeSections');

  return (
    <section className="container py-18 md:py-24">
      <div className="mb-10 flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow={t('caseStudiesEyebrow')}
          title={t('caseStudiesTitle')}
        />
        <Button
          to="/case-studies"
          variant="text"
          className="min-h-0 px-0 hover:gap-3"
        >
          {t('allCaseStudies')}
          <ArrowRightIcon size={18} className="rtl:-scale-x-100" />
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4.5 md:grid-cols-3">
        {placeholderCases.slice(0, 3).map((item) => (
          <CaseCard key={item.slug} item={item} />
        ))}
      </div>
    </section>
  );
}

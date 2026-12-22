import { ArrowLeftIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import { getTranslations } from 'next-intl/server';
import { CaseStudy } from '@/types/case-studies';

type Props = { item: CaseStudy };

export default async function CaseHeader({ item }: Props) {
  const t = await getTranslations('CaseDetail');

  return (
    <section className="container pt-17.5 pb-14.5">
      <Button
        to="/caseStudies"
        variant="text"
        className="mb-12 min-h-0 px-0 hover:gap-3 md:mb-18 justify-self-start"
      >
        <ArrowLeftIcon size={18} className="rtl:-scale-x-100" />
        {t('back')}
      </Button>

      <p className="eyebrow">{item.industry}</p>
      <h1 className="text-xl mb-5 leading-11.25 font-semibold tracking-[-1.5px] md:text-5xl md:leading-13.5 rtl:tracking-normal">
        {item.title}
      </h1>
      {/* <p className="text-base md:text-lg text-muted">{item.summary}</p> */}
    </section>
  );
}

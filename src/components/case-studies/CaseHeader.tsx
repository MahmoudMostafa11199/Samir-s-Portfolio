import { ArrowLeftIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import { getTranslations } from 'next-intl/server';

type Props = {
  item: {
    slug: string;
    industry: string;
    title: string;
    summary: string;
    result: string;
  };
};

export default async function CaseHeader({ item }: Props) {
  const t = await getTranslations('CaseDetail');

  return (
    <section className="container pt-17.5 pb-14.5">
      <Button
        to="/case-studies"
        variant="text"
        className="mb-12 min-h-0 px-0 hover:gap-3 md:mb-18 justify-self-start"
      >
        <ArrowLeftIcon size={18} className="rtl:-scale-x-100" />
        {t('back')}
      </Button>

      <p className="eyebrow">{item.industry}</p>
      <h1 className="max-w-212.5 text-[38px] leading-11.25 font-semibold tracking-[-1.5px] md:text-5xl md:leading-13.5 rtl:tracking-normal">
        {item.title}
      </h1>
      <p className="mt-4.5 text-lg text-muted">{item.summary}</p>
    </section>
  );
}

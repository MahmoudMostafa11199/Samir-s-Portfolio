import { useTranslations } from 'next-intl';
import { ArrowRightIcon } from 'lucide-react';
import { Link } from '@/i18n/navigation';

type Props = {
  item: {
    slug: string;
    industry: string;
    title: string;
    summary: string;
    result: string;
  };
};

export default function CaseCard({ item }: Props) {
  const t = useTranslations('CaseCard');

  return (
    <article className="group relative overflow-hidden rounded-xl border border-line bg-card transition-colors duration-200 hover:border-accent">
      <div className="mono relative flex h-45 items-center justify-center border-b border-line bg-placeholder text-[13px] text-muted">
        {t('screenshot')}
        {/* {item.imageMain ? (
          <Image
            src={item.imageMain}
            alt={item.slug}
            className="object-contain"
            fill
          />
        ) : (
          t('screenshot')
        )} */}
      </div>

      <div className="p-5.5">
        <p className="mb-1.5 text-xs tracking-widest text-muted uppercase rtl:tracking-normal">
          {item.industry}
        </p>
        <h3 className="mb-2 text-xl leading-7 font-semibold">{item.title}</h3>
        <p className="text-sm leading-5.5 text-muted">{item.summary}</p>
        <p className="mono mt-5 mb-4.5 text-lg text-accent">{item.result}</p>

        <Link
          href={`/caseStudies/${item.slug}`}
          className="inline-flex items-center gap-2 text-[13px] font-semibold text-accent transition-all duration-200 group-hover:gap-3 after:absolute after:inset-0"
        >
          {t('readCaseStudy')}
          <ArrowRightIcon size={16} className="rtl:-scale-x-100" />
        </Link>
      </div>
    </article>
  );
}

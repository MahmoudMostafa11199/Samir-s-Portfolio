import { CaseStudy } from '@/types/case-studies';
import { PAGE_SIZE } from '@/utils/constants';
import { getTranslations } from 'next-intl/server';
import CaseCard from './CaseCard';

type Props = { cases: CaseStudy[]; count: number; currentPage: number };

export default async function CaseList({ cases, count, currentPage }: Props) {
  const t = await getTranslations('CaseStudiesPage');

  const start = (currentPage - 1) * PAGE_SIZE;

  return (
    <>
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow">{t('listEyebrow')}</p>
          <h2 className="text-2xl font-semibold md:text-3xl">
            {t('listTitle')}
          </h2>
        </div>

        {cases.length > 0 && (
          <span
            dir="ltr"
            className="mono shrink-0 rounded-lg border border-divider px-3 py-1.5 text-sm text-muted"
          >
            {start + 1}–{start + cases.length} / {count}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 gap-x-4.5 gap-y-6 md:grid-cols-3">
        {cases.map((item, i) => (
          <CaseCard key={item.slug} item={item} priority={i < 2} />
        ))}
      </div>
    </>
  );
}

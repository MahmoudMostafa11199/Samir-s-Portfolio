import { PAGE_SIZE } from '@/utils/constants';
import Pagination from '../ui/Pagination';
import CaseCard from './CaseCard';
import { CaseStudy } from '@/types/case-studies';
import { getTranslations } from 'next-intl/server';

type Props = { cases: CaseStudy[]; page: number };

export default async function CaseList({ cases, page }: Props) {
  const t = await getTranslations('CaseStudiesPage');

  const totalPages = Math.ceil(cases.length / PAGE_SIZE);
  const currentPage = Math.min(Math.max(1, Math.floor(page)), totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const paginationCases = cases.slice(start, start + PAGE_SIZE);

  return (
    <section className="container pt-12 pb-20 md:pt-16 md:pb-28">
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
            {start + 1}–{start + paginationCases.length} / {cases.length}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 gap-x-4.5 gap-y-6 md:grid-cols-3">
        {paginationCases.map((item, i) => (
          <CaseCard key={item.slug} item={item} priority={i < 2} />
        ))}
      </div>

      {cases.length > PAGE_SIZE && (
        <Pagination currentPage={page} totalPages={totalPages} />
      )}
    </section>
  );
}

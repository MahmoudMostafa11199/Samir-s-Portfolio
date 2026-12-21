import { CaseStudy } from '@/types/case-studies';
import { getTranslations } from 'next-intl/server';

type Props = { item: CaseStudy };

export default async function CaseMeta({ item }: Props) {
  const t = await getTranslations('CaseDetail.meta');

  const fields = [
    {
      label: t('clientIndustry'),
      value: [item.client, item.industry].filter(Boolean).join(' · '),
    },
    // { label: t('role'), value: item.role },
    { label: t('period'), value: item.period },
    { label: t('source'), value: item.sourceTool },
  ].filter((field) => field.value);

  return (
    <section className="container grid grid-cols-2 gap-8 py-11 md:grid-cols-3 mb-8">
      {fields.map(({ value, label }) => (
        <div key={`${label}-${value}`} className="flex flex-col gap-1.75">
          <span className="text-xs tracking-[.08em] text-muted uppercase rtl:tracking-normal">
            {label}
          </span>
          <strong className="text-sm">{value}</strong>
        </div>
      ))}
    </section>
  );
}

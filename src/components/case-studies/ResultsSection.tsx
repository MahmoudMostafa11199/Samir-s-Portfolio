import { getTranslations } from 'next-intl/server';
import { SectionHeading } from '../ui/SectionHeading';
import MetricCell from './MatricCell';
import Placeholder from '../ui/Placeholder';

const metricKeys = ['traffic', 'keywords', 'conversions'] as const;
const metricValues = ['[+000%]', '[00]', '[+00%]'];

export default async function ResultsSection() {
  const t = await getTranslations('CaseDetail');

  return (
    <article>
      <div className="mx-auto w-full max-w-180">
        <SectionHeading
          eyebrow={t('results.eyebrow')}
          title={t('results.title')}
        />
      </div>

      <div className="mt-9 grid grid-cols-1 overflow-hidden rounded-xl border border-line bg-card md:grid-cols-3">
        {metricKeys.map((key, i) => (
          <MetricCell
            key={key}
            value={metricValues[i]}
            label={t(`metrics.${key}`)}
          />
        ))}
      </div>

      <div className="mt-4.5 grid grid-cols-1 gap-4.5 md:grid-cols-2">
        <Placeholder
          label={t('results.searchConsole')}
          className="aspect-auto min-h-47.5"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
        <Placeholder
          label={t('results.ga4')}
          className="aspect-auto min-h-47.5"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </div>
    </article>
  );
}

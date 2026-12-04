import { getTranslations } from 'next-intl/server';
import MetricCell from './MatricCell';

const metricKeys = ['traffic', 'keywords', 'conversions'] as const;
const metricValues = ['[+000%]', '[00]', '[+00%]'];

export default async function MetricsBand() {
  const t = await getTranslations('CaseDetail');

  return (
    <section className="border-y border-divider bg-band">
      <div className="container grid grid-cols-1 md:grid-cols-3">
        {metricKeys.map((key, i) => (
          <MetricCell
            key={key}
            value={metricValues[i]}
            label={t(`metrics.${key}`)}
          />
        ))}
      </div>
    </section>
  );
}

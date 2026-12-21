import { Metric } from '@/types/case-studies';
import MetricCell from './MatricCell';

type Props = { metrics: Metric[] };

export default function MetricsBand({ metrics }: Props) {
  const cols = metrics.length === 4 ? 'md:grid-cols-4' : 'md:grid-cols-3';
  return (
    <section className="border-y border-divider bg-band mb-2">
      <div className={`container grid grid-cols-1 ${cols}`}>
        {metrics.map((metric) => (
          <MetricCell
            key={metric.value}
            value={metric.value}
            label={metric.label}
          />
        ))}
      </div>
    </section>
  );
}

import { getTranslations } from 'next-intl/server';

const stats = [
  { key: 'years', value: new Date().getFullYear() - 2020 + '+' },
  { key: 'traffic', value: '300%' },
  { key: 'projects', value: '[00]+' },
] as const;

export default async function StatsSection() {
  const t = await getTranslations('Stats');

  return (
    <section className="border-y border-divider bg-band">
      <div className="container grid grid-cols-1 py-3 md:grid-cols-3 md:py-9.25">
        {stats.map(({ key, value }) => (
          <div
            key={key}
            className="flex flex-col border-b border-line py-6 text-center last:border-b-0 md:border-b-0 md:border-e md:py-0 md:last:border-e-0"
          >
            <strong className="mono text-3xl font-medium text-accent">
              {value}
            </strong>
            <span className="mt-2 text-sm text-muted">{t(key)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

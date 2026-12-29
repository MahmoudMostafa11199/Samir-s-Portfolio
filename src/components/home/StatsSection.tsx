import { Setting, Stat } from '@/types/setting';
import { getTranslations } from 'next-intl/server';
import { Reveal } from '../ui/Reveal';

type Props = {
  data: Setting | null;
};

export default async function StatsSection({ data }: Props) {
  const t = await getTranslations('Stats');

  const stats = data?.stats.length ? data.stats : (t.raw('items') as Stat[]);

  return (
    <section className="border-y border-divider bg-band">
      <div className="container grid grid-cols-1 py-3 md:grid-cols-3 md:py-9.25">
        {stats.map(({ label, value }) => (
          <Reveal key={label}>
            <div className="flex flex-col border-b border-line py-6 text-center last:border-b-0 md:border-b-0 md:border-e md:py-0 md:last:border-e-0">
              <strong
                className="mono text-3xl font-medium text-accent"
                dir="ltr"
              >
                {value}
              </strong>
              <span className="mt-2 text-sm text-muted">{label}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

import { getLocale, getTranslations } from 'next-intl/server';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';
import { Locale } from '@/types/types';

type Step = { title: string; text: string };

export default async function ProcessSection() {
  const t = await getTranslations('Process');
  const steps = t.raw('steps') as Step[];

  const locale = (await getLocale()) as Locale;
  const ar = locale === 'ar';

  return (
    <section className="container pt-18 pb-8 md:pt-24">
      <SectionHeading eyebrow={t('eyebrow')} title={t('title')} />

      <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li key={step.title}>
            <Reveal
              className="h-full rounded-xl border border-line bg-card p-6"
              from={ar ? 'right' : 'left'}
              delay={(index % 4) * 0.1}
            >
              <span className="font-mono text-sm text-accent">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-muted">{step.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

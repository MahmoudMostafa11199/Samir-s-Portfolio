import { getExperiences } from '@/libs/apiExperiences';
import { Locale } from '@/types/types';
import { getLocale, getTranslations } from 'next-intl/server';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';

export default async function ExperienceSection() {
  const t = await getTranslations('HomeSections');
  const locale = (await getLocale()) as Locale;

  const experiences = await getExperiences(locale);

  if (!experiences.length) return null;

  return (
    <section className="bg-band py-18 md:py-24">
      <div className="container">
        <SectionHeading
          eyebrow={t('experienceEyebrow')}
          title={t('experienceTitle')}
        />

        <div className="mt-10 grid gap-3 md:gap-0 md:border-t md:border-line">
          {experiences
            .slice(0, 4)
            .map(({ id, company, role, period, location }) => (
              <Reveal key={id}>
                <article className="grid grid-cols-1 gap-1.75 rounded-xl border border-line bg-card p-5 md:grid-cols-[1.1fr_1.2fr_1.2fr_.7fr] md:items-center md:gap-6 md:rounded-none md:border-0 md:border-b md:bg-transparent md:px-0 md:py-6">
                  <strong>{company}</strong>
                  <span className="text-sm text-muted">{role}</span>
                  <time
                    dir="ltr"
                    className="mono text-[13px] text-muted text-start"
                  >
                    {period}
                  </time>
                  <span className="text-sm text-muted">{location}</span>
                </article>
              </Reveal>
            ))}
        </div>
      </div>
    </section>
  );
}

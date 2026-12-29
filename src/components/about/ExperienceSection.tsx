import { getExperiences } from '@/libs/apiExperiences';
import { cn } from '@/libs/utils';
import { Locale } from '@/types/types';
import { getLocale, getTranslations } from 'next-intl/server';
import { SectionHeading } from '../ui/SectionHeading';
import ExperienceTags from './ExperienceTags';
import { Reveal } from '../ui/Reveal';

export default async function ExperienceSection() {
  const t = await getTranslations('AboutPage');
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

        <div className="mt-12.5 ms-2.5 flex max-w-225 flex-col gap-15 border-s border-accent ps-7 md:ps-10.5">
          {experiences
            .slice(0, 4)
            .map(({ company, role, period, location, achievment, tag, id }) => (
              <Reveal key={id}>
                <article className="relative">
                  <span className="absolute top-1.75 -inset-s-8.5 size-2.75 rounded-full border-2 border-band bg-accent md:-inset-s-12" />

                  <div className="flex flex-col gap-2 md:flex-row md:justify-between md:gap-10">
                    <div>
                      <h3 className="text-xl leading-7 font-semibold">
                        {company}
                      </h3>
                      <p className="text-sm text-muted">{role}</p>
                    </div>
                    <div className="md:text-end">
                      <time dir="ltr" className="mono text-[13px]">
                        {period}
                      </time>
                      <p className="text-sm text-muted">{location}</p>
                    </div>
                  </div>

                  {achievment.length > 0 && (
                    <ul className="my-4 list-disc ps-5 text-sm text-muted">
                      {achievment.map((ach, i) => (
                        <li key={`${ach} - ${i}`}>{ach}</li>
                      ))}
                    </ul>
                  )}

                  <ExperienceTags tags={tag} />
                </article>
              </Reveal>
            ))}
        </div>

        <div
          className={cn(
            'mt-19.5 border-t border-line',
            experiences.length <= 4 && 'hidden',
          )}
        >
          <h3 className="mt-8 mb-4 text-xl font-semibold">
            {t('moreExperience')}
          </h3>
          {experiences
            .slice(4)
            .map(({ id, company, role, period, location }) => (
              <Reveal key={id}>
                <div className="grid grid-cols-1 gap-1 border-b border-divider py-4.5 text-[13px] text-muted md:grid-cols-[1.2fr_1fr_1.2fr_.7fr] md:gap-5 md:py-3.5">
                  <strong className="text-ink">{company}</strong>
                  <span>{role}</span>
                  <time dir="ltr" className="mono text-start">
                    {period}
                  </time>
                  <span>{location}</span>
                </div>
              </Reveal>
            ))}
        </div>
      </div>
    </section>
  );
}

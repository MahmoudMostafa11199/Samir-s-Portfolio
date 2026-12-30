import { getCertifications } from '@/libs/apiCertifications';
import { getEducations } from '@/libs/apiEducations';
import { cn } from '@/libs/utils';
import { Locale } from '@/types/types';
import { getLocale, getTranslations } from 'next-intl/server';
import { Reveal } from '../ui/Reveal';

const certKeys = [
  'socialMediaManagement',
  'socialMediaMarketer',
  'digitalWorld',
  'capstone',
  'master',
] as const;

export default async function EducationSection() {
  const t = await getTranslations('AboutPage');
  const locale = (await getLocale()) as Locale;

  const [educations, certifications] = await Promise.all([
    getEducations(locale),
    getCertifications(locale),
  ]);
  const multiple = educations.length > 1;

  return (
    <section className="container grid grid-cols-1 gap-4.5 pb-18 md:grid-cols-2 md:pb-24">
      <div className="bg-card rounded-xl border border-line p-7.5">
        <p className="eyebrow mb-4!">{t('education.eyebrow')}</p>

        <div className="space-y-3">
          {educations.length ? (
            educations.map((edu) => (
              <Reveal key={edu.id}>
                <article
                  className={cn(
                    multiple && 'rounded-xl border border-line p-7.5',
                  )}
                >
                  <h3
                    className={cn(
                      'mb-1 text-xl font-semibold',
                      !multiple && 'mt-5',
                    )}
                  >
                    {edu.degree}
                  </h3>
                  <p className="text-sm leading-5.5 text-muted">{edu.field}</p>
                  <p className="text-sm leading-5.5 text-muted">
                    {edu.institution}
                  </p>
                  <time className="mono mt-5 inline-block text-[13px] text-accent">
                    {edu.period}
                  </time>
                </article>
              </Reveal>
            ))
          ) : (
            // TEMP fallback
            <Reveal>
              <article>
                <h3 className="mt-5 mb-1 text-xl font-semibold">
                  {t('education.degree')}
                </h3>
                <p className="text-sm leading-5.5 text-muted">
                  {t('education.field')}
                </p>
                <p className="text-sm leading-5.5 text-muted">
                  {t('education.university')}
                </p>
                <time className="mono mt-5 inline-block text-[13px] text-accent">
                  {t('education.period')}
                </time>
              </article>
            </Reveal>
          )}
        </div>
      </div>

      <article className="rounded-xl border border-line bg-card p-7.5">
        <p className="eyebrow">{t('certifications.eyebrow')}</p>
        <ul className="mt-5 list-disc ps-4.5 leading-[2.2] text-muted">
          {certifications.length
            ? certifications.map((cert) => (
                <li key={cert.id}>
                  <Reveal>{cert.name}</Reveal>
                </li>
              ))
            : certKeys.map((key) => (
                <li key={key}>
                  <Reveal>{t(`certifications.${key}`)}</Reveal>
                </li>
              ))}
        </ul>
      </article>
    </section>
  );
}

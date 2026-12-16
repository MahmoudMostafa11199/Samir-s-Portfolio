import { getCertifications } from '@/libs/apiCertifications';
import { getEducations } from '@/libs/apiEducations';
import { cn } from '@/libs/utils';
import { Locale } from '@/types/types';
import { getLocale, getTranslations } from 'next-intl/server';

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
              <article
                key={edu.id}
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
            ))
          ) : (
            // TEMP fallback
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
          )}
        </div>
      </div>

      <article className="rounded-xl border border-line bg-card p-7.5">
        <p className="eyebrow">{t('certifications.eyebrow')}</p>
        <ul className="mt-5 list-disc ps-4.5 leading-[2.2] text-muted">
          {certifications.length
            ? certifications.map((cert) => <li key={cert.id}>{cert.name}</li>)
            : certKeys.map((key) => (
                <li key={key}>{t(`certifications.${key}`)}</li>
              ))}
        </ul>
      </article>
    </section>
  );
}

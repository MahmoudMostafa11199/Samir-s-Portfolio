import { getTranslations } from 'next-intl/server';

const certKeys = [
  'socialMediaManagement',
  'socialMediaMarketer',
  'digitalWorld',
  'capstone',
  'master',
] as const;

export default async function EducationSection() {
  const t = await getTranslations('AboutPage');

  return (
    <section className="container grid grid-cols-1 gap-4.5 pb-18 md:grid-cols-2 md:pb-24">
      <article className="rounded-xl border border-line bg-card p-7.5">
        <p className="eyebrow">{t('education.eyebrow')}</p>
        <h3 className="mt-5 mb-1 text-xl font-semibold">
          {t('education.degree')}
        </h3>
        <p className="text-sm leading-5.5 text-muted">{t('education.field')}</p>
        <p className="text-sm leading-5.5 text-muted">
          {t('education.university')}
        </p>
        <time className="mono mt-5 inline-block text-[13px] text-accent">
          {t('education.period')}
        </time>
      </article>

      <article className="rounded-xl border border-line bg-card p-7.5">
        <p className="eyebrow">{t('certifications.eyebrow')}</p>
        <ul className="mt-5 list-disc ps-4.5 leading-[2.2] text-muted">
          {certKeys.map((key) => (
            <li key={key}>{t(`certifications.${key}`)}</li>
          ))}
        </ul>
      </article>
    </section>
  );
}

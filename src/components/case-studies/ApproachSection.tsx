import { getTranslations } from 'next-intl/server';
import { SectionHeading } from '../ui/SectionHeading';

const stepKeys = ['strategy', 'technical', 'content', 'links'] as const;

export default async function ApproachSection() {
  const t = await getTranslations('CaseDetail');

  return (
    <article className="mx-auto w-full max-w-180">
      <SectionHeading
        eyebrow={t('approach.eyebrow')}
        title={t('approach.title')}
      />
      <p className="mt-6 text-[17px] leading-7 text-muted">
        {t('approach.intro')}
      </p>

      <ol className="mt-7 pt-3">
        {stepKeys.map((key, i) => (
          <li
            key={key}
            className="grid grid-cols-[48px_1fr] gap-5 border-t border-line py-5"
          >
            <span className="mono text-[13px] text-accent">0{i + 1}</span>
            <div>
              <strong>{t(`approach.${key}`)}</strong>
              <p className="mt-1.25 text-muted">{t('approach.detail')}</p>
            </div>
          </li>
        ))}
      </ol>
    </article>
  );
}

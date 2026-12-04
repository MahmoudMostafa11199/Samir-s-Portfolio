import { getTranslations } from 'next-intl/server';
import { SectionHeading } from '../ui/SectionHeading';

export default async function ChallengeSection() {
  const t = await getTranslations('CaseDetail');

  return (
    <article className="mx-auto w-full max-w-180">
      <SectionHeading
        eyebrow={t('challenge.eyebrow')}
        title={t('challenge.title')}
      />
      <p className="mt-6 text-[17px] leading-7 text-muted">
        {t('challenge.body')}
      </p>
    </article>
  );
}

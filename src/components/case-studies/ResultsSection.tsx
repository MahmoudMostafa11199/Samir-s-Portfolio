import { getTranslations } from 'next-intl/server';
import Placeholder from '../ui/Placeholder';
import { SectionHeading } from '../ui/SectionHeading';

export default async function ResultsSection() {
  const t = await getTranslations('CaseDetail');

  return (
    <article>
      <div className="mx-auto w-full max-w-180">
        <SectionHeading
          eyebrow={t('results.eyebrow')}
          title={t('results.title')}
        />
      </div>

      <div className="mt-4.5 grid grid-cols-1 gap-4.5 md:grid-cols-2">
        <Placeholder
          label={t('results.searchConsole')}
          className="aspect-auto min-h-47.5"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
        <Placeholder
          label={t('results.ga4')}
          className="aspect-auto min-h-47.5"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </div>
    </article>
  );
}

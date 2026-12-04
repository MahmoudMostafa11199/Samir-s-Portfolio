import { getTranslations } from 'next-intl/server';
import { Chip } from '../ui/Chip';
import { SectionHeading } from '../ui/SectionHeading';

const skillKeys = [
  'technicalSeo',
  'onPageSeo',
  'linkBuilding',
  'contentStrategy',
  'googleAds',
  'analytics',
  'globalSeo',
  'ranking',
  'sem',
] as const;
const tools = ['Google Search Console', 'SEMrush', 'Ahrefs', 'GA4'];

export default async function SkillSection() {
  const t = await getTranslations('AboutPage');

  return (
    <section className="container py-18 md:py-24">
      <SectionHeading eyebrow={t('skillsEyebrow')} title={t('skillsTitle')} />
      <div className="mt-6.5 flex flex-wrap gap-2.5">
        {skillKeys.map((key) => (
          <Chip key={key}>{t(`skills.${key}`)}</Chip>
        ))}
      </div>
      <div className="mt-6.5 flex flex-wrap gap-2.5">
        {tools.map((tool) => (
          <Chip key={tool}>{tool}</Chip>
        ))}
      </div>
    </section>
  );
}

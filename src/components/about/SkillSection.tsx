import { getLocale, getTranslations } from 'next-intl/server';
import { Chip } from '../ui/Chip';
import { SectionHeading } from '../ui/SectionHeading';
import { getSkillsAndTools } from '@/libs/apiSkills';
import { Locale } from '@/types/types';
import { Reveal } from '../ui/Reveal';

// TEMP fallback: remove when the site is improved
const skillKeys = [
  'technicalSeo',
  'seoStrategy',
  'onPageSeo',
  'internationalSeo',
  'linkBuilding',
  'analytics',
  'geo',
  'contentStrategy',
  'googleAds',
  'globalSeo',
  'ranking',
  'sem',
  'socialMedia',
  'copywriting',
] as const;

const fallbackTools = [
  'Google Search Console',
  'GA4',
  'Ahrefs',
  'SEMrush',
  'Screaming Frog',
  'Looker Studio',
];

export default async function SkillSection() {
  const t = await getTranslations('AboutPage');
  const locale = (await getLocale()) as Locale;

  const { skills, tools } = await getSkillsAndTools(locale);

  const skillList = skills.length
    ? skills
    : skillKeys.map((key) => t(`skills.${key}`));
  const toolList = tools.length ? tools : fallbackTools;

  return (
    <section className="container py-18 md:py-24">
      <SectionHeading eyebrow={t('skillsEyebrow')} title={t('skillsTitle')} />

      {/* Skills */}
      <div className="mt-6.5 flex flex-wrap gap-2.5 gap-y-5">
        {skillList.map((key) => (
          <Reveal key={key}>
            <Chip key={key}>{key}</Chip>
          </Reveal>
        ))}
      </div>

      {/* Tools */}
      <div className="mt-6.5 flex flex-wrap gap-2.5 gap-y-5">
        {toolList.map((tool) => (
          <Reveal key={tool}>
            <Chip>{tool}</Chip>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

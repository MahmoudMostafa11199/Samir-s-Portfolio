import { getLocale, getTranslations } from 'next-intl/server';
import { SectionHeading } from '../ui/SectionHeading';
import { Chip } from '../ui/Chip';
import { getTools } from '@/libs/apiSkills';
import { Locale } from '@/types/types';
import { Reveal } from '../ui/Reveal';

export default async function ToolsSection() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations('HomeSections');

  const tools = await getTools(locale);

  if (!tools.length) return null;

  return (
    <section className="container pt-18 pb-8 md:pt-24">
      <SectionHeading eyebrow={t('toolsEyebrow')} title={t('toolsTitle')} />

      <div className="mt-6 flex flex-wrap gap-3">
        {tools.map((tool) => (
          <Reveal key={tool.name}>
            <Chip>{tool.name}</Chip>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

import { getTranslations } from 'next-intl/server';
import { SectionHeading } from '../ui/SectionHeading';
import { Chip } from '../ui/Chip';

const tools = ['Google Search Console', 'SEMrush', 'Ahrefs', 'GA4'];

export default async function ToolsSection() {
  const t = await getTranslations('HomeSections');

  return (
    <section className="container pt-18 pb-8 md:pt-24">
      <SectionHeading eyebrow={t('toolsEyebrow')} title={t('toolsTitle')} />

      <div className="mt-6 flex flex-wrap gap-3">
        {tools.map((tool) => (
          <Chip key={tool}>{tool}</Chip>
        ))}
      </div>
    </section>
  );
}

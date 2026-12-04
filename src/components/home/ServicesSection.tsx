import { getTranslations } from 'next-intl/server';
import { SectionHeading } from '../ui/SectionHeading';

const services = [
  'technicalSeo',
  'onPageSeo',
  'linkBuilding',
  'contentStrategy',
  'googleAds',
  'analytics',
] as const;

export default async function ServicesSection() {
  const t = await getTranslations('Services');

  return (
    <section id="services" className="scroll-mt-20 bg-band py-18 md:py-24">
      <div className="container">
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} />

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {services.map((key, index) => (
            <article
              key={key}
              className="min-h-45 rounded-xl border border-line bg-card p-6 transition-colors duration-200 hover:border-accent md:min-h-51.5"
            >
              <span className="text-[13px] text-accent">0{index + 1}</span>
              <h3 className="mt-8.75 mb-2 text-xl leading-7 font-semibold">
                {t(`${key}.title`)}
              </h3>
              <p className="text-sm leading-5.5 text-muted">
                {t(`${key}.description`)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { getTranslations } from 'next-intl/server';
import { SectionHeading } from '../ui/SectionHeading';
import { serviceSlugs } from '@/utils/services';
import { Link } from '@/i18n/navigation';
import { Reveal } from '../ui/Reveal';

const services = [
  'technicalSeo',
  'seoStrategy',
  'onPageSeo',
  'internationalSeo',
  'linkBuilding',
  'analyticsReporting',
  'contentStrategy',
  'googleAds',
] as const;

export default async function ServicesSection() {
  const t = await getTranslations('Services');

  return (
    <section id="services" className="scroll-mt-20 bg-band py-18 md:py-24">
      <div className="container">
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} />

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {services.map((key, index) => {
            const page = serviceSlugs.find((s) => s.key === key);
            const title = t(`${key}.title`);

            return (
              <Reveal key={key} delay={(index % 3) * 0.1}>
                <article className="relative min-h-45 rounded-xl border border-line bg-card p-6 transition-colors duration-200 hover:border-accent md:min-h-51.5">
                  <span className="text-[13px] text-accent">0{index + 1}</span>
                  <h3 className="mt-8.75 mb-2 text-xl leading-7 font-semibold">
                    {page ? (
                      <Link
                        href={`/services/${page.slug}`}
                        className="after:absolute after:inset-0"
                      >
                        {title}
                      </Link>
                    ) : (
                      title
                    )}
                  </h3>
                  <p className="text-sm leading-5.5 text-muted">
                    {t(`${key}.description`)}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

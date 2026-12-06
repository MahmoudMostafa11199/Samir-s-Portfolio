import ContactBand from '@/components/shared/ContactBand';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { routing } from '@/i18n/routing';
import { buildMetadata } from '@/utils/seo';
import { serviceSlugs } from '@/utils/services';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';

type Props = { params: Promise<{ locale: string; slug: string }> };
type Faq = { q: string; a: string };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    serviceSlugs.map(({ slug }) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const service = serviceSlugs.find((s) => s.slug === slug);
  if (!service) return {};

  const meta = await getTranslations({ locale, namespace: 'Meta' });
  const s = await getTranslations({
    locale,
    namespace: `ServicePages.${service.key}`,
  });

  return buildMetadata({
    locale,
    siteName: meta('siteName'),
    title: s('metaTitle'),
    description: s('metaDescription'),
    path: `/services/${slug}`,
  });
}

export default async function ServicesPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const service = serviceSlugs.find((s) => s.slug === slug);
  if (!service) notFound();

  const p = await getTranslations('ServicePage');
  const s = await getTranslations(`ServicePages.${service.key}`);

  const includes = s.raw('includes') as string[];
  const steps = s.raw('steps') as string[];
  const faq = s.raw('faq') as Faq[];

  return (
    <>
      {/* Intro */}
      <section className="container pt-18 md:pt-24">
        <h1 className="text-4xl font-bold md:text-5xl">{s('name')}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">{s('intro')}</p>
        <div className="mt-6">
          <Button to="/contact" variant="primary">
            {p('cta')}
          </Button>
        </div>
      </section>

      {/* Includes */}
      <section className="container pt-18 md:pt-24">
        <SectionHeading eyebrow={s('name')} title={p('includes')} />
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {includes.map((item) => (
            <li
              key={item}
              className="flex gap-3 rounded-xl border border-line bg-card p-4"
            >
              <span aria-hidden className="text-accent">
                ✓
              </span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Process */}
      <section className="container pt-18 md:pt-24">
        <SectionHeading eyebrow={s('name')} title={p('process')} />
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li
              key={step}
              className="rounded-xl border border-line bg-card p-6"
            >
              <span className="font-mono text-sm text-accent">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className="mt-4">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* FAQ */}
      <section className="container pt-18 pb-18 md:pt-24 md:pb-24">
        <SectionHeading eyebrow={s('name')} title={p('faq')} />
        <div className="mt-6 divide-y divide-line border-y border-line">
          {faq.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden
                  className="text-2xl leading-none text-accent transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-3xl text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <ContactBand />
    </>
  );
}

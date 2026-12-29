import CaseHeader from '@/components/case-studies/CaseHeader';
import CaseMeta from '@/components/case-studies/CaseMeta';
import CaseStory from '@/components/case-studies/CaseStory';
import MetricsBand from '@/components/case-studies/MetricsBand';
import ContactBand from '@/components/layout/ContactBand';
import JsonLd from '@/components/seo/JsonLd';
import ImagePlaceholder from '@/components/ui/ImagePlaceholder';
import NextLink from '@/components/ui/NextLink';
import QuoteCard from '@/components/ui/QuoteCard';
import { Reveal } from '@/components/ui/Reveal';
import { routing } from '@/i18n/routing';
import { getCaseStudies } from '@/libs/apiCaseStudies';
import { Locale } from '@/types/types';
import { getImageUrl } from '@/utils/helpers';
import { buildCaseStudySchema } from '@/utils/schema';
import { buildMetadata } from '@/utils/seo';
import { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Image from 'next/image';
import { notFound } from 'next/navigation';

//
export const revalidate = 43200;

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export async function generateStaticParams() {
  const params = await Promise.all(
    routing.locales.map(async (locale) => {
      const { data: items } = await getCaseStudies(locale).catch(() => ({
        data: [],
        count: 0,
      }));

      return items.map(({ slug }) => ({ locale, slug }));
    }),
  );

  return params.flat();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: 'Meta' });

  const { data: cases } = await getCaseStudies(locale);
  const item = cases.find((c) => c.slug === slug);
  if (!item) return {};

  return buildMetadata({
    locale,
    siteName: t('siteName'),
    title: item.title,
    description: item.context || item.summary,
    path: `/caseStudies/${slug}`,
  });
}

export default async function Page({ params }: Props) {
  const t = await getTranslations('CaseDetail');
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const { data: cases } = await getCaseStudies(locale);

  const index = cases.findIndex((c) => c.slug === slug);
  if (index === -1) notFound();

  const item = cases[index];
  const next = cases[(index + 1) % cases.length];

  const [heroImage] = item.images ?? [];
  const imageUrl = getImageUrl(heroImage);

  return (
    <>
      <JsonLd
        data={buildCaseStudySchema(locale, item, imageUrl || undefined)}
      />

      {/* Intro */}
      <CaseHeader item={item} />

      {/* Quick results */}
      <MetricsBand metrics={item.metrics.slice(0, 4)} />

      {/* Meta */}
      <CaseMeta item={item} />

      {/* Story */}
      <Reveal>
        <CaseStory
          blocks={[
            { eyebrow: t('story.situation'), body: item.context },
            { eyebrow: t('story.done'), body: item.summary },
            { eyebrow: t('story.result'), body: item.result },
          ]}
        />
      </Reveal>

      {/* Hero screenshot */}
      <Reveal>
        <figure className="container mb-8">
          {imageUrl ? (
            <>
              <Image
                src={imageUrl}
                alt={item.slug}
                width={1920}
                height={1000}
                quality={90}
                sizes="100vw"
                className="h-auto w-full rounded-xl border border-line"
              />
              <figcaption className="mt-3 text-xs text-muted tracking-wider">
                <bdi>
                  {item.sourceTool} · {item.period}
                </bdi>
              </figcaption>
            </>
          ) : (
            <ImagePlaceholder className="aspect-video w-full text-foreground" />
          )}
        </figure>
      </Reveal>

      {item.images?.length > 1 && (
        <div className="container grid gap-4 md:grid-cols-2">
          {item.images.slice(1).map((src, i) => (
            <Reveal key={src} delay={(i % 2) * 0.1}>
              <figure>
                <Image
                  src={getImageUrl(src)!}
                  alt=""
                  width={1200}
                  height={700}
                  quality={85}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="h-auto w-full rounded-xl border border-line"
                />
              </figure>
            </Reveal>
          ))}
        </div>
      )}

      <div className="container flex flex-col gap-20 pt-20 pb-20 md:gap-26 md:pt-26 md:pb-28">
        {/* Challenge */}
        {/* <ChallengeSection /> */}

        {/* Approach */}
        {/* <ApproachSection /> */}

        {/* Results */}
        {/* <ResultsSection /> */}

        {/* Client quote */}
        {item.testimonialQuote && (
          <Reveal>
            <QuoteCard
              item={{
                id: item.id,
                quote: item.testimonialQuote,
                author: item.testimonialAuthor,
                role: '',
                company: '',
              }}
              single={true}
            />
          </Reveal>
        )}

        {/* Next case */}
        {cases.length > 1 && (
          <Reveal>
            <NextLink
              href={`/caseStudies/${next.slug}`}
              title={next.title}
              eyebrow={t('next.eyebrow')}
            />
          </Reveal>
        )}
      </div>

      <ContactBand />
    </>
  );
}

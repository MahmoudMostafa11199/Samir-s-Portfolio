import { ArrowRightIcon } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import { Button } from '../ui/Button';
import { Setting, Stat } from '@/types/setting';
import { getImageUrl } from '@/utils/helpers';
import CountUp from '../ui/CountUp';

type Props = {
  data: Setting | null;
};

export default async function HeroSection({ data }: Props) {
  const t = await getTranslations('Hero');
  const tStats = await getTranslations('Stats');

  const stats = data?.stats.length
    ? data.stats
    : (tStats.raw('items') as Stat[]);

  const photo = data?.photoUrl ?? '/images/samir.webp';

  return (
    <section className="grid-bg overflow-hidden pt-18 pb-20 md:pt-26 md:pb-28">
      <div className="container grid grid-cols-1 items-center gap-16 md:grid-cols-[7fr_5fr]">
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-green-700 dark:text-green-400">
            {data?.tagline.map((word, i) => (
              <span key={word}>
                {i > 0 && <span className="opacity-40"> • </span>}
                {word}
              </span>
            ))}
          </p>

          <h1 className="mb-6 text-[44px] leading-12.5 font-semibold tracking-[-2.5px] md:text-[60px] md:leading-16.5 rtl:tracking-normal">
            <span className="relative inline-block">
              {data?.name ?? t('name')}
              <svg
                aria-hidden
                viewBox="0 0 240 30"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-x-0 -bottom-2 h-[0.28em] w-full text-accent"
                fill="none"
              >
                <path
                  d="M4 6C60 26 180 26 236 6"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </span>
          </h1>
          <p className="mb-5 text-lg leading-7 text-accent md:text-xl">
            {data?.headline ?? t('role')}
          </p>
          <p className="mb-8 max-w-147.5 text-lg leading-7 text-muted">
            {data?.summary ?? t('summary')}
          </p>
          <div className="flex flex-col items-stretch gap-4.5 md:flex-row md:items-center md:gap-7">
            <Button
              to="/caseStudies"
              variant="primary"
              className="w-full md:w-auto"
            >
              {t('primaryCta')}
              <ArrowRightIcon size={18} className="rtl:-scale-x-100" />
            </Button>
            <Button
              to="/contact"
              variant="text"
              className="self-center px-2 hover:gap-3 md:self-auto"
            >
              {t('secondaryCta')}
              <ArrowRightIcon size={18} className="rtl:-scale-x-100" />
            </Button>
          </div>
        </div>

        <div className="relative flex h-102.5 w-full items-center justify-center md:h-110 md:w-100 md:justify-self-end">
          {/* Circles */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div className="absolute size-140 rounded-full border border-[color-mix(in_srgb,var(--accent)_14%,transparent)]" />
            <div className="absolute size-107.5 rounded-full border border-[color-mix(in_srgb,var(--accent)_26%,transparent)]" />
            <div className="absolute size-82.5 rounded-full bg-[color-mix(in_srgb,var(--accent)_10%,transparent)]" />
          </div>

          {/* Poinst */}
          <span
            aria-hidden
            className="absolute inset-s-2 top-6 size-2.5 rounded-full bg-[color-mix(in_srgb,var(--accent)_70%,transparent)]"
          />
          <span
            aria-hidden
            className="absolute inset-s-10 top-20 size-1.5 rounded-full bg-[color-mix(in_srgb,var(--accent)_45%,transparent)]"
          />
          <span
            aria-hidden
            className="absolute inset-e-4 bottom-8 size-2 rounded-full bg-[color-mix(in_srgb,var(--accent)_60%,transparent)]"
          />

          <div className="absolute size-110 rounded-full blur-[18px] bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_24%,transparent),transparent_68%)]" />
          <div className="relative z-10 h-93.75 w-75 overflow-hidden md:h-100 md:w-[320px]">
            <Image
              src={getImageUrl(photo, '/images/samir.webp')!}
              alt={t('photoLabel')}
              className="object-cover rounded-md"
              fill
              priority
              fetchPriority="high"
              sizes="(min-width: 768px) 320px, 300px"
            />
          </div>

          {stats[1] && (
            <div className="absolute inset-e-0 top-1 z-20 flex max-w-38.75 flex-col rounded-[10px] border border-line bg-card px-4 py-3 md:-inset-e-2">
              <strong className="mono text-xl sm:text-2xl leading-tight font-medium text-accent">
                <CountUp value={String(stats[1].value)} />
              </strong>
              <span className="mt-1 text-[11px] sm:text-xs leading-4 text-muted">
                {stats[1].label}
              </span>
            </div>
          )}

          {stats[0] && (
            <div className="absolute inset-s-0 bottom-1 z-20 flex max-w-38.75 flex-col rounded-[10px] border border-line bg-card px-4 py-3 md:-inset-s-1">
              <strong className="mono text-xl sm:text-2xl leading-tight font-medium text-accent">
                <CountUp value={String(stats[0].value)} />
              </strong>
              <span className="mt-1 text-[11px] sm:text-xs leading-4 text-muted">
                {stats[0].label}
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

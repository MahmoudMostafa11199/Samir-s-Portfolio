import { Link } from '@/i18n/navigation';
import { CaseStudy } from '@/types/case-studies';
import { getImageUrl } from '@/utils/helpers';
import { ArrowRightIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import ImagePlaceholder from '../ui/ImagePlaceholder';

type Props = { item: CaseStudy; priority?: boolean };

export default function CaseCard({ item, priority }: Props) {
  const t = useTranslations('CaseCard');

  const [heroImage] = item.images ?? [];
  const imageUrl = getImageUrl(heroImage);

  return (
    <article className="group relative h-full overflow-hidden rounded-xl border border-line bg-card transition-colors duration-200 hover:border-accent">
      <div className="mono relative flex h-45 items-center justify-center border-b border-line bg-placeholder text-[13px] text-muted">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={item.slug}
            className="object-cover"
            sizes="(min-width: 768px) 50vw, 100vw"
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            fill
          />
        ) : (
          <ImagePlaceholder className="h-full w-full text-foreground" />
        )}
      </div>

      <div className="p-5.5">
        <p className="mb-1.5 text-xs tracking-widest text-muted uppercase rtl:tracking-normal">
          {item.industry}
        </p>

        <h3 className="mb-2 text-[19px] leading-7 font-semibold line-clamp-2">
          {item.title}
        </h3>

        <p className="text-[13px] mb-6 leading-5.5 text-muted line-clamp-3">
          {item.summary}
        </p>

        <p className="mono mb-4.5 text-[11px] text-accent line-clamp-1">
          {item.headline}
        </p>

        <Link
          href={`/caseStudies/${item.slug}`}
          className="inline-flex items-center gap-2 text-[13px] font-semibold text-accent transition-all duration-200 group-hover:gap-3 after:absolute after:inset-0"
        >
          {t('readCaseStudy')}
          <ArrowRightIcon size={16} className="rtl:-scale-x-100" />
        </Link>
      </div>
    </article>
  );
}

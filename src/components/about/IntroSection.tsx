import { getSiteSettings } from '@/libs/apiSetting';
import { Locale } from '@/types/types';
import { sectors } from '@/utils/constants';
import { ArrowRightIcon } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';
import Image from 'next/image';
import { Button } from '../ui/Button';
import { Chip } from '../ui/Chip';
import { getImageUrl } from '@/utils/helpers';

export default async function IntroSection() {
  const t = await getTranslations('AboutPage');
  const tSectors = await getTranslations('Sectors');
  const locale = (await getLocale()) as Locale;

  const data = await getSiteSettings(locale);

  const photo = data?.photoUrl || '/images/samir.webp';

  const paragraph = data?.aboutLong.length
    ? data.aboutLong
    : [t('bio1'), t('bio2'), t('bio3')];

  const industries = data?.industries.length
    ? data.industries
    : sectors.map((key) => tSectors(key));

  return (
    <section className="container grid grid-cols-1 items-center gap-14.5 py-17.5 md:grid-cols-[5fr_7fr] md:gap-22.5 md:py-24">
      <div className="relative flex h-102.5 w-full items-center justify-center md:h-110 md:w-105">
        <div className="absolute aspect-square w-full rounded-full blur-[18px] bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_24%,transparent),transparent_68%)] md:w-110" />
        <div className="relative z-10 flex h-93.75 w-75 md:h-100 md:w-[320px]">
          <Image
            src={getImageUrl(photo, '/images/samir.webp')!}
            alt={t('photoLabel') || 'Samir’s photo'}
            fill
            priority
            fetchPriority="high"
            sizes="(min-width: 768px) 320px, 300px"
            className="object-cover rounded-md"
          />
        </div>
      </div>

      <div>
        <p className="eyebrow">{t('eyebrow')}</p>
        <h1 className="mb-7 max-w-212.5 text-[38px] leading-11.25 font-semibold tracking-[-1.5px] md:text-5xl md:leading-13.5 rtl:tracking-normal">
          {t('title')}
        </h1>

        <div className="space-y-4 text-[17px] leading-7 text-muted">
          {paragraph.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
        </div>

        <div className="my-6.5 flex flex-wrap gap-2.5">
          {industries.map((label) => (
            <Chip key={label}>{label}</Chip>
          ))}
        </div>

        <Button
          to="/contact"
          variant="text"
          className="min-h-0 px-0 hover:gap-3 justify-self-start"
        >
          {t('contactLink')}
          <ArrowRightIcon size={18} className="rtl:-scale-x-100" />
        </Button>
      </div>
    </section>
  );
}

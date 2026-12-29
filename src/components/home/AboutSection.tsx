import { getLocale, getTranslations } from 'next-intl/server';
import { ArrowRightIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import { Chip } from '../ui/Chip';
import { Setting } from '@/types/setting';
import { sectors } from '@/utils/constants';
import { Reveal } from '../ui/Reveal';

type Props = {
  data: Setting | null;
};

export default async function AboutSection({ data }: Props) {
  const t = await getTranslations('HomeAbout');
  const tSectors = await getTranslations('Sectors');
  const locale = await getLocale();

  const industries = data?.industries.length
    ? data?.industries
    : sectors.map((key) => tSectors(key));

  const ar = locale === 'ar';

  return (
    <section className="container grid grid-cols-1 gap-14.5 py-18 md:grid-cols-2 md:items-center md:gap-22.5 md:py-24">
      <Reveal from={ar ? 'right' : 'left'}>
        <div>
          <p className="eyebrow">{t('eyebrow')}</p>
          <h2 className="text-[30px] leading-9.5 font-semibold tracking-[-1.5px] md:text-4xl md:leading-11 rtl:tracking-normal">
            {t('title')}
          </h2>
        </div>
      </Reveal>

      <Reveal from={ar ? 'left' : 'right'}>
        <div>
          <p className="text-[17px] leading-7 text-muted">
            {data?.aboutShort || t('body')}
          </p>

          <div className="my-6.5 flex flex-wrap gap-2.5">
            {industries.map((key) => (
              <Chip key={key}>{key}</Chip>
            ))}
          </div>

          <Button
            to="/about"
            variant="text"
            className="min-h-0 px-0 hover:gap-3 justify-self-start"
          >
            {t('more')}
            <ArrowRightIcon size={18} className="rtl:-scale-x-100" />
          </Button>
        </div>
      </Reveal>
    </section>
  );
}

import { getTranslations } from 'next-intl/server';
import { ArrowRightIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import { Chip } from '../ui/Chip';

const sectors = ['local', 'ecommerce', 'b2b'] as const;

export default async function AboutSection() {
  const t = await getTranslations('HomeAbout');
  const tSectors = await getTranslations('Sectors');

  return (
    <section className="container grid grid-cols-1 gap-14.5 py-18 md:grid-cols-2 md:items-center md:gap-22.5 md:py-24">
      <div>
        <p className="eyebrow">{t('eyebrow')}</p>
        <h2 className="text-[30px] leading-9.5 font-semibold tracking-[-1.5px] md:text-4xl md:leading-11 rtl:tracking-normal">
          {t('title')}
        </h2>
      </div>

      <div>
        <p className="text-[17px] leading-7 text-muted">{t('body')}</p>

        <div className="my-6.5 flex flex-wrap gap-2.5">
          {sectors.map((key) => (
            <Chip key={key}>{tSectors(key)}</Chip>
          ))}
        </div>

        <Button to="/about" variant="text" className="min-h-0 px-0 hover:gap-3 justify-self-start">
          {t('more')}
          <ArrowRightIcon size={18} className="rtl:-scale-x-100" />
        </Button>
      </div>
    </section>
  );
}

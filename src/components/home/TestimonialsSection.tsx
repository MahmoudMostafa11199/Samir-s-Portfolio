import { getTestimonials } from '@/libs/apiTestimonials';
import { getLocale, getTranslations } from 'next-intl/server';
import { SectionHeading } from '../ui/SectionHeading';
import TestimonialsSlider from './TestimonialsSlider';
import { Locale } from '@/types/types';

export default async function TestimonialsSection() {
  const t = await getTranslations('HomeSections');
  const locale = (await getLocale()) as Locale;

  const items = await getTestimonials(locale);

  if (items.length === 0) return null;

  return (
    <section className="container py-18 md:py-24">
      <SectionHeading
        eyebrow={t('testimonialsEyebrow')}
        title={t('testimonialsTitle')}
      />

      <TestimonialsSlider items={items} />
    </section>
  );
}

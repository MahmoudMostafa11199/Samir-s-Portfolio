import { getTestimonials } from '@/libs/apiTestimonials';
import { getLocale, getTranslations } from 'next-intl/server';
import { SectionHeading } from '../ui/SectionHeading';
import TestimonialsSlider from './TestimonialsSlider';

export default async function TestimonialsSection() {
  const t = await getTranslations('HomeSections');
  const locale = await getLocale();
  const data = await getTestimonials();

  const items = data.map((row) => ({
    id: row.id as string,
    quote: row[`quote_${locale}`],
    author: row[`author_${locale}`],
    role: row[`role_${locale}`],
    company: row[`company_${locale}`],
  }));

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

import { getTranslations } from 'next-intl/server';
import { SectionHeading } from '../ui/SectionHeading';
import QuoteCard from '../ui/QuoteCard';

export default async function TestimonialsSection() {
  const t = await getTranslations('HomeSections');

  return (
    <section className="container py-18 md:py-24">
      <SectionHeading
        eyebrow={t('testimonialsEyebrow')}
        title={t('testimonialsTitle')}
      />

      <div className="mt-10 grid grid-cols-1 gap-4.5 md:grid-cols-2">
        {[1, 2].map((id) => (
          <QuoteCard key={id} />
        ))}
      </div>
    </section>
  );
}

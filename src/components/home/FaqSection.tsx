import { getTranslations } from 'next-intl/server';
import { SectionHeading } from '../ui/SectionHeading';
import Faq from '../ui/Faq';
import { Reveal } from '../ui/Reveal';

type FaqItem = { q: string; a: string };

export default async function FaqSection() {
  const t = await getTranslations('Faq');
  const items = t.raw('items') as FaqItem[];

  return (
    <section className="container pt-18 pb-8 md:pt-24">
      <SectionHeading eyebrow={t('eyebrow')} title={t('title')} />

      <div className="mt-8 divide-y divide-line border-y border-line">
        {items.map((item) => (
          <Reveal key={item.q}>
            <Faq question={item.q} answer={item.a} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

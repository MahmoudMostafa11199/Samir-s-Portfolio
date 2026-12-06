import { getTranslations } from 'next-intl/server';
import { SectionHeading } from '../ui/SectionHeading';

type FaqItem = { q: string; a: string };

export default async function FaqSection() {
  const t = await getTranslations('Faq');
  const items = t.raw('items') as FaqItem[];

  return (
    <section className="container pt-18 pb-8 md:pt-24">
      <SectionHeading eyebrow={t('eyebrow')} title={t('title')} />

      <div className="mt-8 divide-y divide-line border-y border-line">
        {items.map((item) => (
          <details key={item.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
              {item.q}
              <span
                aria-hidden
                className="text-2xl leading-none text-accent transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 ps-2 max-w-3xl text-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

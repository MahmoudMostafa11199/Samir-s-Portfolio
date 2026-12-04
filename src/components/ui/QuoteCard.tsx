import { getTranslations } from 'next-intl/server';

export default async function QuoteCard() {
  const tQuote = await getTranslations('Testimonial');

  return (
    <article className="mx-auto w-full max-w-180 rounded-xl border border-line bg-card p-7.5 transition-colors duration-200 hover:border-accent">
      <span
        aria-hidden="true"
        className="mono text-[42px] leading-none text-accent"
      >
        “
      </span>
      <blockquote className="mt-3.5 mb-7 text-lg leading-7">
        {tQuote('quote')}
      </blockquote>
      <p className="text-sm leading-5.5 text-muted">{tQuote('attribution')}</p>
    </article>
  );
}
